"""Build the XLSX template and test fixtures with the Python standard library only.

Run from the repository root:
    python3 -I 08-pricing/tools/tests/make_xlsx_fixtures.py
The files are committed, so you only need this if you change the sample.
"""
import csv
import pathlib
import zipfile
from xml.sax.saxutils import escape

HERE = pathlib.Path(__file__).resolve().parent
TOOLS = HERE.parent
NUMERIC = {"pack_size", "regular_price", "promo_price"}

CONTENT_TYPES = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/>
</Types>"""
ROOT_RELS = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>"""
WORKBOOK = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheets><sheet name="{name}" sheetId="1" r:id="rId1"/></sheets>
</workbook>"""
WB_RELS = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/>
</Relationships>"""


def col(i):
    s = ""
    i += 1
    while i:
        i, r = divmod(i - 1, 26)
        s = chr(65 + r) + s
    return s


def build(path, rows, numeric_cols=(), formulas=None, sheet_name="Price ladder"):
    """rows: list of lists of str. numeric_cols: column indexes written as numbers.
    formulas: {(row, col): (formula, cached_value)} written as formula cells."""
    formulas = formulas or {}
    shared, index = [], {}
    xml_rows = []
    for r, row in enumerate(rows):
        cells = []
        for c, value in enumerate(row):
            ref = f"{col(c)}{r + 1}"
            if (r, c) in formulas:
                f, v = formulas[(r, c)]
                cells.append(f'<c r="{ref}"><f>{escape(f)}</f><v>{v}</v></c>')
            elif value == "":
                continue
            elif r > 0 and c in numeric_cols:
                cells.append(f'<c r="{ref}"><v>{value}</v></c>')
            else:
                if value not in index:
                    index[value] = len(shared)
                    shared.append(value)
                cells.append(f'<c r="{ref}" t="s"><v>{index[value]}</v></c>')
        xml_rows.append(f'<row r="{r + 1}">{"".join(cells)}</row>')
    sheet = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
             '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
             f'<sheetData>{"".join(xml_rows)}</sheetData></worksheet>')
    sst = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
           f'<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="{len(shared)}" uniqueCount="{len(shared)}">'
           + "".join(f'<si><t xml:space="preserve">{escape(s)}</t></si>' for s in shared) + "</sst>")
    path.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for name, data in [("[Content_Types].xml", CONTENT_TYPES), ("_rels/.rels", ROOT_RELS),
                           ("xl/workbook.xml", WORKBOOK.format(name=escape(sheet_name))), ("xl/_rels/workbook.xml.rels", WB_RELS),
                           ("xl/worksheets/sheet1.xml", sheet), ("xl/sharedStrings.xml", sst)]:
            z.writestr(zipfile.ZipInfo(name, date_time=(2026, 1, 1, 0, 0, 0)), data, zipfile.ZIP_DEFLATED)


def main():
    with open(TOOLS / "samples" / "price-ladder-template.csv", newline="", encoding="utf-8") as f:
        rows = list(csv.reader(f))
    header = rows[0]
    numeric = {i for i, h in enumerate(header) if h in NUMERIC}
    build(TOOLS / "samples" / "price-ladder-template.xlsx", rows, numeric)

    fx = HERE / "fixtures"
    # Same rows, but one price is a formula. Its saved value must be read, never computed.
    # The formula text says =1+1 while the saved value is 18.95: the reader must return 18.95.
    b400 = next(i for i, r in enumerate(rows) if r[0] == "SH-B-400")
    build(fx / "ladder-with-formula.xlsx", rows, numeric, formulas={(b400, header.index("regular_price")): ("1+1", "18.95")})
    # Markup-looking text must be shown as text, never as HTML.
    hostile = [header,
               ["<img src=x onerror=alert(1)>", "Shampoo", "<b>Brand X</b>", "X-1", "Entry", "400", "ml", "9.95", ""],
               ["X-2", "Shampoo", "Brand Y", "Y-1", "Premium", "400", "ml", "19.95", ""]]
    build(fx / "ladder-hostile-text.xlsx", hostile, numeric, sheet_name="<script>")


if __name__ == "__main__":
    main()
