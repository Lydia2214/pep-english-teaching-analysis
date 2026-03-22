/**
 * docx_template.js
 * Shared helper functions & document builder for 人教版一年级上册教材解析文档
 */
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, LevelFormat, PageBreak
} = require('docx');
const fs = require('fs');

// ─── Colours ──────────────────────────────────────────────────────────────
const C = {
  BLUE_DARK:    "1F4E79",
  BLUE_MID:     "2E75B6",
  BLUE_LIGHT:   "D6E4F0",
  BLUE_VLIGHT:  "EBF4FB",
  ORANGE:       "C45911",
  ORANGE_LIGHT: "FCE4D6",
  GREEN:        "375623",
  GREEN_LIGHT:  "E2EFDA",
  YELLOW_LIGHT: "FFF2CC",
  PURPLE:       "6A3D7A",
  PURPLE_LIGHT: "F3E8F8",
  GREY:         "404040",
};

// ─── Page ──────────────────────────────────────────────────────────────────
const PAGE_W   = 11906;
const MARGIN   = 1080;
const CONTENT_W = PAGE_W - MARGIN * 2;

// ─── Borders ──────────────────────────────────────────────────────────────
function bd(color = "AAAAAA") { return { style: BorderStyle.SINGLE, size: 4, color }; }
function cellBd(color = "AAAAAA") { return { top: bd(color), bottom: bd(color), left: bd(color), right: bd(color) }; }
function thickLeft(color) { return { top: bd(color), bottom: bd(color), left: { style: BorderStyle.SINGLE, size: 16, color }, right: bd(color) }; }

// ─── makeCell ─────────────────────────────────────────────────────────────
function makeCell({ text = "", width, fill = "FFFFFF", bold = false, size = 18,
                    color = "000000", vAlign = VerticalAlign.TOP, colspan = 1,
                    italic = false, center = false, borderColor = "AAAAAA" }) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    columnSpan: colspan,
    borders: cellBd(borderColor),
    shading: { fill, type: ShadingType.CLEAR },
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    verticalAlign: vAlign,
    children: text.split('\n').map((line, i) => new Paragraph({
      alignment: center ? AlignmentType.CENTER : AlignmentType.LEFT,
      spacing: { before: i === 0 ? 0 : 40, after: 0 },
      children: [new TextRun({ text: line, bold, size, color, font: "Arial Unicode MS", italic })]
    }))
  });
}

function headerCell(text, width, fill = C.BLUE_MID, textColor = "FFFFFF") {
  return makeCell({ text, width, fill, bold: true, size: 18, color: textColor,
                    vAlign: VerticalAlign.CENTER, center: true, borderColor: fill });
}

// ─── Paragraphs ────────────────────────────────────────────────────────────
function sectionH(text, level = 1) {
  const sizes = { 1: 28, 2: 24, 3: 22 };
  const colors = { 1: C.BLUE_DARK, 2: C.BLUE_MID, 3: C.GREY };
  return new Paragraph({
    spacing: { before: level === 1 ? 320 : 200, after: 120 },
    border: level === 1 ? { bottom: { style: BorderStyle.SINGLE, size: 8, color: C.BLUE_MID, space: 4 } } : undefined,
    children: [new TextRun({ text, bold: true, size: sizes[level], color: colors[level], font: "Arial Unicode MS" })]
  });
}

function para(text, { bold = false, size = 20, color = "333333", indent = 0, spacing = 60 } = {}) {
  return new Paragraph({
    spacing: { before: spacing, after: spacing },
    indent: indent ? { left: indent } : undefined,
    children: [new TextRun({ text, bold, size, color, font: "Arial Unicode MS" })]
  });
}

function spacer(size = 80) {
  return new Paragraph({ spacing: { before: size, after: 0 }, children: [] });
}

// ─── Info box ─────────────────────────────────────────────────────────────
function infoBox(lines, fill = C.BLUE_VLIGHT, borderColor = C.BLUE_MID) {
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA },
    columnWidths: [CONTENT_W],
    rows: [new TableRow({ children: [new TableCell({
      width: { size: CONTENT_W, type: WidthType.DXA },
      borders: thickLeft(borderColor),
      shading: { fill, type: ShadingType.CLEAR },
      margins: { top: 100, bottom: 100, left: 200, right: 120 },
      children: lines.map((l, i) => new Paragraph({
        spacing: { before: i === 0 ? 0 : 50, after: 0 },
        children: [new TextRun({ text: l, size: 19, color: "333333", font: "Arial Unicode MS" })]
      }))
    })]})],
  });
}

// ─── Table builders ────────────────────────────────────────────────────────

/** 整体教材解析总表 */
function buildAnalysisTable(rows) {
  const COLS = [1300, 3000, 2700, 2746];
  const SUM  = COLS.reduce((a,b)=>a+b,0);
  const ALTS = ["FFFFFF", "F0F8FF"];
  return new Table({
    width: { size: SUM, type: WidthType.DXA }, columnWidths: COLS,
    rows: [
      new TableRow({ tableHeader: true, children: [
        headerCell("模块", COLS[0]),
        headerCell("内容（可直接用作成稿）", COLS[1]),
        headerCell("课堂抓手（落地做法）", COLS[2]),
        headerCell("评价观察点（达标表现）", COLS[3]),
      ]}),
      ...rows.map(([mod, content, handle, eval_], i) => new TableRow({ children: [
        makeCell({ text: mod,     width: COLS[0], fill: C.BLUE_VLIGHT, bold: true, size: 18, color: C.BLUE_DARK }),
        makeCell({ text: content, width: COLS[1], fill: ALTS[i%2], size: 18 }),
        makeCell({ text: handle,  width: COLS[2], fill: ALTS[i%2], size: 18 }),
        makeCell({ text: eval_,   width: COLS[3], fill: ALTS[i%2], size: 18 }),
      ]}))
    ]
  });
}

/** 易错点表 */
function buildErrorTable(rows) {
  const COLS = [1700, 2200, 5846];
  const SUM  = COLS.reduce((a,b)=>a+b,0);
  return new Table({
    width: { size: SUM, type: WidthType.DXA }, columnWidths: COLS,
    rows: [
      new TableRow({ tableHeader: true, children: [
        headerCell("易错现象", COLS[0], C.ORANGE),
        headerCell("诊断原因", COLS[1], C.ORANGE),
        headerCell("课堂对策", COLS[2], C.ORANGE),
      ]}),
      ...rows.map(([a,b,c,highlight], i) => new TableRow({ children: [
        makeCell({ text: a, width: COLS[0], fill: highlight ? C.PURPLE_LIGHT : (i%2===0 ? C.ORANGE_LIGHT : "FFFFFF"), size: 17, bold: !!highlight, color: highlight ? C.PURPLE : "333333" }),
        makeCell({ text: b, width: COLS[1], fill: highlight ? C.PURPLE_LIGHT : (i%2===0 ? C.ORANGE_LIGHT : "FFFFFF"), size: 17 }),
        makeCell({ text: c, width: COLS[2], fill: highlight ? C.PURPLE_LIGHT : (i%2===0 ? C.ORANGE_LIGHT : "FFFFFF"), size: 17 }),
      ]}))
    ]
  });
}

/** 活动建议表 */
function buildActivityTable(rows) {
  const COLS = [1500, 3900, 3000, 1346];
  const SUM  = COLS.reduce((a,b)=>a+b,0);
  return new Table({
    width: { size: SUM, type: WidthType.DXA }, columnWidths: COLS,
    rows: [
      new TableRow({ tableHeader: true, children: [
        headerCell("活动名称", COLS[0], C.GREEN),
        headerCell("操作方式", COLS[1], C.GREEN),
        headerCell("核心目的", COLS[2], C.GREEN),
        headerCell("控时建议", COLS[3], C.GREEN),
      ]}),
      ...rows.map(([a,b,c,d], i) => new TableRow({ children: [
        makeCell({ text: a, width: COLS[0], fill: i%2===0 ? C.GREEN_LIGHT : "FFFFFF", bold: true, size: 17, color: C.GREEN }),
        makeCell({ text: b, width: COLS[1], fill: i%2===0 ? C.GREEN_LIGHT : "FFFFFF", size: 17 }),
        makeCell({ text: c, width: COLS[2], fill: i%2===0 ? C.GREEN_LIGHT : "FFFFFF", size: 17 }),
        makeCell({ text: d, width: COLS[3], fill: i%2===0 ? C.GREEN_LIGHT : "FFFFFF", size: 17, center: true }),
      ]}))
    ]
  });
}

/** 示范脚本框 */
function buildDemoScript(title, steps) {
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: [CONTENT_W],
    rows: [new TableRow({ children: [new TableCell({
      width: { size: CONTENT_W, type: WidthType.DXA },
      borders: thickLeft(C.GREEN),
      shading: { fill: C.GREEN_LIGHT, type: ShadingType.CLEAR },
      margins: { top: 120, bottom: 120, left: 200, right: 160 },
      children: [
        new Paragraph({ spacing: { before: 0, after: 60 }, children: [
          new TextRun({ text: title, bold: true, size: 20, color: C.GREEN, font: "Arial Unicode MS" })
        ]}),
        ...steps.map(([label, text]) => new Paragraph({ spacing: { before: 40, after: 0 }, children: [
          new TextRun({ text: label, bold: true, size: 18, color: C.GREEN, font: "Arial Unicode MS" }),
          new TextRun({ text, size: 18, color: "333333", font: "Arial Unicode MS" })
        ]}))
      ]
    })]})],
  });
}

/** 导入情境钩子表 */
function buildStoryTable(hooks) {
  const COLS = [1400, CONTENT_W - 1400];
  return new Table({
    width: { size: CONTENT_W, type: WidthType.DXA }, columnWidths: COLS,
    rows: [
      new TableRow({ tableHeader: true, children: [
        headerCell("课时", COLS[0], C.PURPLE),
        headerCell("导入情境钩子（开场 1–2 句话，让孩子立刻有代入感）", COLS[1], C.PURPLE),
      ]}),
      ...hooks.map(([lesson, text], i) => new TableRow({ children: [
        makeCell({ text: lesson, width: COLS[0], fill: i%2===0 ? C.PURPLE_LIGHT : "FFFFFF", bold: true, size: 18, color: C.PURPLE, center: true, vAlign: VerticalAlign.CENTER }),
        makeCell({ text,         width: COLS[1], fill: i%2===0 ? C.PURPLE_LIGHT : "FFFFFF", size: 19, italic: true }),
      ]}))
    ]
  });
}

/** 儿童化语言对照表 */
function buildLangTable(rows) {
  const COLS = [2000, 3600, 4146];
  const SUM  = COLS.reduce((a,b)=>a+b,0);
  return new Table({
    width: { size: SUM, type: WidthType.DXA }, columnWidths: COLS,
    rows: [
      new TableRow({ tableHeader: true, children: [
        headerCell("数学概念", COLS[0], C.BLUE_DARK),
        headerCell("老师说（建议用语）", COLS[1], C.BLUE_DARK),
        headerCell("孩子回应（预期表达）", COLS[2], C.BLUE_DARK),
      ]}),
      ...rows.map(([a,b,c,warn], i) => new TableRow({ children: [
        makeCell({ text: a, width: COLS[0], fill: i%2===0 ? C.BLUE_LIGHT : C.BLUE_VLIGHT, bold: true, size: 17, color: C.BLUE_DARK }),
        makeCell({ text: b, width: COLS[1], fill: i%2===0 ? C.BLUE_LIGHT : C.BLUE_VLIGHT, size: 17, italic: true, color: warn ? C.ORANGE : "333333" }),
        makeCell({ text: c, width: COLS[2], fill: i%2===0 ? C.BLUE_LIGHT : C.BLUE_VLIGHT, size: 17, color: C.GREEN }),
      ]}))
    ]
  });
}

/** 形成性评价清单 */
function buildEvalTable(rows) {
  const COLS = [600, 2000, 2400, 2373, 2373];
  const SUM  = COLS.reduce((a,b)=>a+b,0);
  const ALTS = [C.BLUE_LIGHT, C.BLUE_VLIGHT];
  return new Table({
    width: { size: SUM, type: WidthType.DXA }, columnWidths: COLS,
    rows: [
      new TableRow({ tableHeader: true, children: [
        headerCell("维度", COLS[0]),
        headerCell("观察维度", COLS[1]),
        headerCell("观察点（课堂看什么）", COLS[2]),
        headerCell("达标表现（能做到什么）", COLS[3]),
        headerCell("快速补救（怎么马上帮到 ta）", COLS[4]),
      ]}),
      ...rows.map(([dim, name, observe, achieve, remedy], i) => new TableRow({ children: [
        makeCell({ text: dim,     width: COLS[0], fill: C.BLUE_MID, bold: true, size: 20, color: "FFFFFF", vAlign: VerticalAlign.CENTER, center: true }),
        makeCell({ text: name,    width: COLS[1], fill: ALTS[i%2], bold: true, size: 18, color: C.BLUE_DARK }),
        makeCell({ text: observe, width: COLS[2], fill: ALTS[i%2], size: 17 }),
        makeCell({ text: achieve, width: COLS[3], fill: ALTS[i%2], size: 17 }),
        makeCell({ text: remedy,  width: COLS[4], fill: ALTS[i%2], size: 17 }),
      ]}))
    ]
  });
}

/** 课时总览表 */
function buildLessonTable(rows) {
  const COLS = [500, 1200, 1500, 2500, 2000, 2046];
  const SUM  = COLS.reduce((a,b)=>a+b,0);
  const ALTS = [C.BLUE_LIGHT, C.BLUE_VLIGHT];
  return new Table({
    width: { size: SUM, type: WidthType.DXA }, columnWidths: COLS,
    rows: [
      new TableRow({ tableHeader: true, children: [
        headerCell("课时", COLS[0], C.BLUE_DARK),
        headerCell("课时主题", COLS[1], C.BLUE_DARK),
        headerCell("核心句（孩子能记）", COLS[2], C.BLUE_DARK),
        headerCell("关键活动（15–20分钟）", COLS[3], C.BLUE_DARK),
        headerCell("练习类型（建议）", COLS[4], C.BLUE_DARK),
        headerCell("过渡桥", COLS[5], C.BLUE_DARK),
      ]}),
      ...rows.map(([num, theme, core, acts, practice, bridge], i) => new TableRow({ children: [
        makeCell({ text: String(num), width: COLS[0], fill: ALTS[i%2], bold: true, size: 20, color: C.BLUE_DARK, center: true, vAlign: VerticalAlign.CENTER }),
        makeCell({ text: theme,    width: COLS[1], fill: ALTS[i%2], bold: true, size: 17, color: C.BLUE_DARK }),
        makeCell({ text: core,     width: COLS[2], fill: ALTS[i%2], size: 17, italic: true, color: C.ORANGE }),
        makeCell({ text: acts,     width: COLS[3], fill: ALTS[i%2], size: 17 }),
        makeCell({ text: practice, width: COLS[4], fill: ALTS[i%2], size: 17 }),
        makeCell({ text: bridge,   width: COLS[5], fill: ALTS[i%2], size: 17, italic: true, color: "555555" }),
      ]}))
    ]
  });
}

// ─── MAIN DOCUMENT BUILDER ────────────────────────────────────────────────
function buildDocument(unit) {
  const {
    title, subtitle, timeNote, rhythmNote,
    overviewItems,
    analysisRows,
    keyPoints, difficulties,
    errorRows,
    activities,
    demoScriptTitle, demoScriptSteps,
    storyHooks,
    langRows,
    evalRows,
    lessonRows,
    transitionNote,
  } = unit;

  const children = [
    // ── TITLE ──────────────────────────────────────────────────────────
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 60 },
      children: [new TextRun({ text: title, bold: true, size: 44, color: C.BLUE_DARK, font: "Arial Unicode MS" })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 60 },
      children: [new TextRun({ text: subtitle, size: 22, color: "666666", font: "Arial Unicode MS" })] }),
    new Paragraph({ alignment: AlignmentType.CENTER,
      border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: C.BLUE_MID, space: 6 } },
      spacing: { before: 0, after: 200 },
      children: [new TextRun({ text: `共 ${lessonRows.length} 课时  |  适用年级：一年级  |  人教版数学上册`, size: 18, color: C.BLUE_MID, font: "Arial Unicode MS" })] }),

    // ── TIME & RHYTHM ──────────────────────────────────────────────────
    infoBox([`【时间建议】${timeNote}`], C.BLUE_VLIGHT, C.BLUE_MID),
    spacer(100),
    infoBox([`【课堂固定节奏】${rhythmNote}`], C.YELLOW_LIGHT, "C09000"),
    spacer(120),

    // ── SECTION 1: 单元整体一览 ────────────────────────────────────────
    sectionH("一、单元整体一览"),
    para("本单元围绕以下核心认知建立启蒙框架："),
    ...overviewItems.map(item => para(item, { indent: 360 })),
    spacer(80),

    // ── SECTION 2: 整体教材解析总表 ────────────────────────────────────
    sectionH("二、整体教材解析总表"),
    buildAnalysisTable(analysisRows),
    spacer(120),

    // ── SECTION 3: 重难点 ─────────────────────────────────────────────
    new Paragraph({ children: [new PageBreak()] }),
    sectionH("三、重难点与易错点（高亮版）"),
    sectionH("重点", 2),
    ...keyPoints.map(p => para(`• ${p}`, { indent: 240 })),
    spacer(60),
    sectionH("难点", 2),
    ...difficulties.map(p => para(`• ${p}`, { indent: 240 })),
    spacer(80),
    sectionH("易混淆 / 易错点诊断与对策", 2),
    buildErrorTable(errorRows),
    spacer(120),

    // ── SECTION 4: 活动建议 ────────────────────────────────────────────
    new Paragraph({ children: [new PageBreak()] }),
    sectionH("四、活动建议（可直接照做）"),
    para("高频活动库——每节选 1–2 个即可，全程趣味化，无压力："),
    spacer(60),
    buildActivityTable(activities),
    spacer(100),

    sectionH("教师示范脚本", 2),
    buildDemoScript(demoScriptTitle, demoScriptSteps),
    spacer(100),

    sectionH("每课时导入情境钩子", 2),
    para("开场 1–2 句话给孩子一个故事代入感，注意力立刻到位："),
    spacer(60),
    buildStoryTable(storyHooks),
    spacer(100),

    sectionH("儿童化语言对照表", 2),
    para("老师可直接照着说，无需即兴想措辞："),
    spacer(60),
    buildLangTable(langRows),
    spacer(120),

    // ── SECTION 5: 评价清单 ────────────────────────────────────────────
    new Paragraph({ children: [new PageBreak()] }),
    sectionH("五、形成性评价清单（课堂观察用）"),
    infoBox(["【正向纠错原则】孩子答错时，不直接否定，先说「你再想一想？」或「我们一起来」，让孩子自己发现错误，保护参与积极性和对数学的好感。"], C.ORANGE_LIGHT, C.ORANGE),
    spacer(80),
    buildEvalTable(evalRows),
    spacer(120),

    // ── SECTION 6: 课时总览 ────────────────────────────────────────────
    sectionH("六、单元课时总览（内容块 × 课时）"),
    buildLessonTable(lessonRows),
    spacer(100),

    // ── 过渡提示 ───────────────────────────────────────────────────────
    infoBox(["【单元过渡提示】", transitionNote], C.YELLOW_LIGHT, "C09000"),
    spacer(60),
  ];

  return new Document({
    styles: {
      default: { document: { run: { font: "Arial Unicode MS", size: 20, color: "333333" } } },
      paragraphStyles: [
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { size: 30, bold: true, font: "Arial Unicode MS", color: C.BLUE_DARK },
          paragraph: { spacing: { before: 300, after: 120 }, outlineLevel: 0 } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { size: 24, bold: true, font: "Arial Unicode MS", color: C.BLUE_MID },
          paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 1 } },
      ]
    },
    numbering: { config: [{ reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022",
      alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 480, hanging: 240 }, spacing: { before: 40, after: 40 } } } }] }] },
    sections: [{
      properties: {
        page: { size: { width: PAGE_W, height: 16838 }, margin: { top: MARGIN, right: MARGIN, bottom: MARGIN, left: MARGIN } }
      },
      headers: { default: new Header({ children: [new Paragraph({
        border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: C.BLUE_MID, space: 4 } },
        spacing: { before: 0, after: 80 },
        children: [
          new TextRun({ text: `${title}  教材解析（最终版）`, size: 18, color: C.BLUE_MID, font: "Arial Unicode MS" }),
          new TextRun({ text: "        人教版一年级数学上册", size: 16, color: "888888", font: "Arial Unicode MS" }),
        ]
      })]}) },
      footers: { default: new Footer({ children: [new Paragraph({
        border: { top: { style: BorderStyle.SINGLE, size: 4, color: C.BLUE_LIGHT, space: 4 } },
        alignment: AlignmentType.CENTER, spacing: { before: 80 },
        children: [
          new TextRun({ text: "第 ", size: 16, color: "888888", font: "Arial Unicode MS" }),
          new TextRun({ children: [PageNumber.CURRENT], size: 16, color: "888888", font: "Arial Unicode MS" }),
          new TextRun({ text: " 页", size: 16, color: "888888", font: "Arial Unicode MS" }),
        ]
      })]}) },
      children,
    }]
  });
}

module.exports = { buildDocument, Packer, fs };
