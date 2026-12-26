from pathlib import Path

from openpyxl import Workbook
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.workbook.properties import CalcProperties

ROOT = Path(__file__).resolve().parents[1]
OUTPUT_DIR = ROOT / "public" / "templates"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

FOREST = "12372B"
FOREST_DEEP = "09251D"
GOLD = "C5A56A"
RICE = "F5F1E8"
CREAM = "FBFAF6"
INPUT_BLUE = "DDEBF7"
FORMULA_GREY = "E7E6E6"
NOTE_YELLOW = "FFF2CC"
NEGATIVE_RED = "F4CCCC"
WHITE = "FFFFFF"
TEXT = "18251F"
THIN = Side(style="thin", color="D5DDD7")
BORDER = Border(bottom=THIN)
CURRENCY = '#,##0;[Red]-#,##0'
PERCENT = '0%'

wb = Workbook()
wb.calculation = CalcProperties(calcId=191029, fullCalcOnLoad=True, forceFullCalc=True)
wb.properties.creator = "Padi Capital Group — Concept Blueprint"
wb.properties.title = "Model Perencanaan Modal dan Keuangan Induk"
wb.properties.subject = "Simulator kas dan skenario; angka awal ilustratif"
wb.properties.description = "Buku kerja konseptual. Bukan proyeksi aktual atau rekomendasi investasi."


def setup_sheet(ws, tab_color=FOREST, landscape=False):
    ws.sheet_view.showGridLines = False
    ws.sheet_properties.tabColor = tab_color
    ws.freeze_panes = "A4"
    ws.page_setup.orientation = "landscape" if landscape else "portrait"
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.oddFooter.center.text = "Padi Capital Group · Model konseptual · &[Page]/&[Pages]"
    ws.oddFooter.center.size = 8
    ws.oddFooter.center.color = "66716B"


def title(ws, text, subtitle, end_col):
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=end_col)
    cell = ws.cell(1, 1, text)
    cell.font = Font(name="Aptos Display", size=20, bold=True, color=WHITE)
    cell.fill = PatternFill("solid", fgColor=FOREST)
    cell.alignment = Alignment(vertical="center")
    ws.row_dimensions[1].height = 40
    ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=end_col)
    cell = ws.cell(2, 1, subtitle)
    cell.font = Font(name="Aptos", size=10, italic=True, color=TEXT)
    cell.fill = PatternFill("solid", fgColor=RICE)
    cell.alignment = Alignment(wrap_text=True, vertical="center")
    ws.row_dimensions[2].height = 34


def header(ws, row, start, end):
    for col in range(start, end + 1):
        cell = ws.cell(row, col)
        cell.font = Font(name="Aptos", size=10, bold=True, color=WHITE)
        cell.fill = PatternFill("solid", fgColor=FOREST)
        cell.alignment = Alignment(wrap_text=True, vertical="center")
    ws.row_dimensions[row].height = 30


def input_cell(cell):
    cell.fill = PatternFill("solid", fgColor=INPUT_BLUE)
    cell.font = Font(name="Aptos", size=10, color="1F4E79")
    cell.border = BORDER


def formula_cell(cell):
    cell.fill = PatternFill("solid", fgColor=FORMULA_GREY)
    cell.font = Font(name="Aptos", size=10, color=TEXT)
    cell.border = BORDER


def body_cell(cell, wrap=False):
    cell.font = Font(name="Aptos", size=10, color=TEXT)
    cell.alignment = Alignment(vertical="top", wrap_text=wrap)
    cell.border = BORDER


def widths(ws, values):
    for col, width in values.items():
        ws.column_dimensions[col].width = width


def negative_format(ws, ranges):
    red_fill = PatternFill("solid", fgColor=NEGATIVE_RED)
    for cell_range in ranges:
        ws.conditional_formatting.add(
            cell_range,
            CellIsRule(operator="lessThan", formula=["0"], fill=red_fill),
        )


# Baca Saya
ws = wb.active
ws.title = "Baca Saya"
setup_sheet(ws)
title(ws, "Model Perencanaan Modal dan Keuangan Induk", "Padi Capital Group · Versi 1.0 · 26 Desember 2026 · Angka awal hanya contoh ilustratif.", 6)
widths(ws, {"A": 4, "B": 26, "C": 26, "D": 26, "E": 26, "F": 4})
ws["B4"] = "Tujuan"
ws["B4"].font = Font(name="Aptos", size=14, bold=True, color=FOREST)
ws["B5"] = "Menguji ketahanan kas, cadangan likuiditas, komitmen modal, dan skenario dasar/tekanan. Model ini bukan proyeksi aktual atau rekomendasi besaran modal."
ws.merge_cells("B5:E6")
ws["B5"].alignment = Alignment(wrap_text=True, vertical="top")
instructions = [
    ("1", "Tetapkan pemilik", "Tentukan CFO, Treasurer, FP&A, periode, mata uang, dan cakupan entitas."),
    ("2", "Isi sumber & penggunaan", "Hanya sumber yang layak dihitung sebagai kas tersedia yang dimasukkan ke perbandingan."),
    ("3", "Isi asumsi", "Gunakan bukti. Beri status belum diverifikasi bila informasi belum tersedia."),
    ("4", "Uji skenario", "Tinjau 13 minggu, proyeksi 12 bulan, cadangan, dan runway."),
    ("5", "Dokumentasikan", "Lengkapi checklist, log perubahan, keputusan, pemilik, dan tanggal."),
]
ws["B8"] = "Alur kerja"
ws["B8"].font = Font(name="Aptos", size=14, bold=True, color=FOREST)
for row, (number, heading, description) in enumerate(instructions, 10):
    ws.cell(row, 2, number).font = Font(name="Aptos Display", size=14, bold=True, color=GOLD)
    ws.cell(row, 3, heading).font = Font(name="Aptos", size=11, bold=True, color=FOREST)
    ws.cell(row, 4, description)
    ws.merge_cells(start_row=row, start_column=4, end_row=row, end_column=5)
    ws.cell(row, 4).alignment = Alignment(wrap_text=True, vertical="top")
    ws.row_dimensions[row].height = 34
ws["B17"] = "Legenda"
ws["B17"].font = Font(name="Aptos", size=14, bold=True, color=FOREST)
for row, (label, fill, description) in enumerate([
    ("Input", INPUT_BLUE, "Dapat diubah oleh pemilik model sesuai bukti."),
    ("Formula", FORMULA_GREY, "Dihitung otomatis; jangan ditimpa tanpa persetujuan."),
    ("Asumsi terbuka", NOTE_YELLOW, "Membutuhkan bukti atau validasi."),
    ("Negatif", NEGATIVE_RED, "Saldo atau pemeriksaan memerlukan perhatian."),
], 19):
    ws.cell(row, 2, label)
    ws.cell(row, 2).fill = PatternFill("solid", fgColor=fill)
    ws.cell(row, 3, description)
    ws.merge_cells(start_row=row, start_column=3, end_row=row, end_column=5)
ws["B25"] = "Batas penting"
ws["B25"].font = Font(name="Aptos", size=14, bold=True, color=FOREST)
ws["B26"] = "Pendanaan yang belum pasti tidak dihitung sebagai kas tersedia. Model tidak menilai kelayakan investasi, pajak, devisa, konsolidasi, covenant, atau kontinjen secara otomatis."
ws.merge_cells("B26:E28")
ws["B26"].alignment = Alignment(wrap_text=True, vertical="top")

# Asumsi
ws = wb.create_sheet("Asumsi")
setup_sheet(ws, landscape=True)
title(ws, "Asumsi dan Perhitungan", "Biru = input · Abu-abu = formula · Mata uang IDR · Skenario tekanan adalah contoh, bukan standar industri.", 6)
headers = ["Kode", "Parameter", "Satuan", "Dasar", "Tekanan", "Sumber / catatan"]
for col, value in enumerate(headers, 1):
    ws.cell(4, col, value)
header(ws, 4, 1, 6)
widths(ws, {"A": 10, "B": 34, "C": 18, "D": 22, "E": 22, "F": 42})
inputs = [
    (5, "A01", "Saldo awal", "IDR", 10_000_000_000, "=D5", "Contoh; gunakan rekening koran terverifikasi"),
    (6, "A02", "Komitmen modal 12 bulan", "IDR", 4_000_000_000, "=D6", "Contoh; kontrak/persetujuan"),
    (7, "A03", "Biaya tetap per bulan", "IDR / bulan", 500_000_000, "=D7", "Contoh; anggaran/kontrak"),
    (8, "A04", "Inflow operasional per bulan", "IDR / bulan", 0, "=D8", "Contoh; jangan masukkan dividen belum pasti"),
    (9, "A05", "Cadangan minimum", "bulan", 6, "=D9", "Contoh; kebijakan likuiditas"),
    (10, "A06", "Faktor biaya", "pengali", 1, 1.15, "Contoh tekanan biaya naik 15%"),
    (11, "A07", "Faktor inflow", "pengali", 1, 0.8, "Contoh tekanan inflow turun 20%"),
]
for row, code, label, unit, base, stress, note in inputs:
    values = [code, label, unit, base, stress, note]
    for col, value in enumerate(values, 1):
        ws.cell(row, col, value)
        body_cell(ws.cell(row, col), wrap=col in (2, 6))
    input_cell(ws.cell(row, 4))
    input_cell(ws.cell(row, 5))
    ws.cell(row, 4).number_format = "0.00" if row in (10, 11) else "0" if row == 9 else CURRENCY
    ws.cell(row, 5).number_format = "0.00" if row in (10, 11) else "0" if row == 9 else CURRENCY
ws["A13"] = "Perhitungan"
ws["A13"].font = Font(name="Aptos", size=12, bold=True, color=FOREST)
calculated = [
    (14, "A08", "Biaya bulanan disesuaikan", "IDR / bulan", "=D7*D10", "=E7*E10"),
    (15, "A09", "Inflow bulanan disesuaikan", "IDR / bulan", "=D8*D11", "=E8*E11"),
    (16, "A10", "Komitmen bulanan", "IDR / bulan", "=D6/12", "=E6/12"),
    (17, "A11", "Net burn operasional", "IDR / bulan", "=D14-D15", "=E14-E15"),
    (18, "A12", "Runway termasuk komitmen", "bulan", '=IF(D17+D16<=0,"Tidak habis melalui burn",(D5)/(D17+D16))', '=IF(E17+E16<=0,"Tidak habis melalui burn",(E5)/(E17+E16))'),
    (19, "A13", "Kas setelah komitmen", "IDR", "=D5-D6", "=E5-E6"),
    (20, "A14", "Cadangan minimum", "IDR", "=D14*D9", "=E14*E9"),
    (21, "A15", "Posisi setelah cadangan", "IDR", "=D19-D20", "=E19-E20"),
    (22, "A16", "Status aritmetika awal", "label", '=IF(D21<0,"Perlu penyesuaian","Secara aritmetika memadai")', '=IF(E21<0,"Perlu penyesuaian","Secara aritmetika memadai")'),
]
for row, code, label, unit, base, stress in calculated:
    for col, value in enumerate([code, label, unit, base, stress], 1):
        ws.cell(row, col, value)
        body_cell(ws.cell(row, col), wrap=col == 2)
    formula_cell(ws.cell(row, 4))
    formula_cell(ws.cell(row, 5))
    if row != 18 and row != 22:
        ws.cell(row, 4).number_format = CURRENCY
        ws.cell(row, 5).number_format = CURRENCY
ws["D24"] = "Catatan"
ws["E24"] = "Semua input di atas adalah contoh. Ganti dengan data terverifikasi dan lengkapi Log Perubahan."
ws.merge_cells("E24:F24")
ws["E24"].fill = PatternFill("solid", fgColor=NOTE_YELLOW)
ws["E24"].alignment = Alignment(wrap_text=True)
negative_format(ws, ["D19:E21"])
ws.auto_filter.ref = "A4:F11"

# Proyeksi 12 Bulan
ws = wb.create_sheet("Proyeksi 12 Bulan")
setup_sheet(ws, landscape=True)
title(ws, "Proyeksi 12 Bulan", "Arus kas = inflow − biaya − komitmen bulanan. Saldo negatif diberi penanda merah.", 11)
headers = ["Bulan", "Inflow dasar", "Biaya dasar", "Komitmen dasar", "Arus kas dasar", "Saldo akhir dasar", "Inflow tekanan", "Biaya tekanan", "Komitmen tekanan", "Arus kas tekanan", "Saldo akhir tekanan"]
for col, value in enumerate(headers, 1):
    ws.cell(4, col, value)
header(ws, 4, 1, 11)
widths(ws, {get_column_letter(col): 19 for col in range(2, 12)})
ws.column_dimensions["A"].width = 10
for month in range(1, 13):
    row = month + 4
    ws.cell(row, 1, month)
    ws.cell(row, 2, "=Asumsi!$D$15")
    ws.cell(row, 3, "=Asumsi!$D$14")
    ws.cell(row, 4, "=Asumsi!$D$16")
    ws.cell(row, 5, f"=B{row}-C{row}-D{row}")
    ws.cell(row, 6, "=Asumsi!$D$5+E5" if month == 1 else f"=F{row-1}+E{row}")
    ws.cell(row, 7, "=Asumsi!$E$15")
    ws.cell(row, 8, "=Asumsi!$E$14")
    ws.cell(row, 9, "=Asumsi!$E$16")
    ws.cell(row, 10, f"=G{row}-H{row}-I{row}")
    ws.cell(row, 11, "=Asumsi!$E$5+J5" if month == 1 else f"=K{row-1}+J{row}")
    for col in range(1, 12):
        body_cell(ws.cell(row, col))
        if col > 1:
            ws.cell(row, col).number_format = CURRENCY
            formula_cell(ws.cell(row, col))
negative_format(ws, ["E5:F16", "J5:K16"])
ws.auto_filter.ref = "A4:K16"

# 13 Minggu Kas
ws = wb.create_sheet("13 Minggu Kas")
setup_sheet(ws, landscape=True)
title(ws, "Proyeksi Kas 13 Minggu", "Pendekatan konversi bulanan × 12 ÷ 52. Ganti dengan tanggal pembayaran aktual bila tersedia.", 8)
headers = ["Minggu", "Saldo awal", "Inflow", "Biaya", "Komitmen", "Pengeluaran lain", "Arus kas", "Saldo akhir"]
for col, value in enumerate(headers, 1):
    ws.cell(4, col, value)
header(ws, 4, 1, 8)
widths(ws, {"A": 10, "B": 20, "C": 20, "D": 20, "E": 20, "F": 20, "G": 20, "H": 20})
for week in range(1, 14):
    row = week + 4
    ws.cell(row, 1, week)
    ws.cell(row, 2, "=Asumsi!$D$5" if week == 1 else f"=H{row-1}")
    ws.cell(row, 3, "=Asumsi!$D$15*12/52")
    ws.cell(row, 4, "=Asumsi!$D$14*12/52")
    ws.cell(row, 5, "=Asumsi!$D$16*12/52")
    ws.cell(row, 6, 0)
    ws.cell(row, 7, f"=C{row}-D{row}-E{row}-F{row}")
    ws.cell(row, 8, f"=B{row}+G{row}")
    for col in range(1, 9):
        body_cell(ws.cell(row, col))
        if col > 1:
            ws.cell(row, col).number_format = CURRENCY
    input_cell(ws.cell(row, 6))
    ws.cell(row, 6).number_format = CURRENCY
negative_format(ws, ["G5:H17"])

# Sumber & Penggunaan
ws = wb.create_sheet("Sumber & Penggunaan")
setup_sheet(ws, landscape=True)
title(ws, "Sumber dan Penggunaan Dana", "Hanya sumber dengan ‘Ya’ pada kas tersedia yang masuk ke total. Pendanaan dijanjikan bukan kas.", 6)
widths(ws, {"A": 32, "B": 25, "C": 22, "D": 18, "E": 20, "F": 42})
ws["A4"] = "SUMBER"
ws["A4"].font = Font(name="Aptos", size=12, bold=True, color=FOREST)
for col, value in enumerate(["Sumber", "Status", "Jumlah", "Kas tersedia?", "Tanggal cair", "Bukti"], 1):
    ws.cell(5, col, value)
header(ws, 5, 1, 6)
sources = [
    ("Setoran modal", "Terverifikasi", 10_000_000_000, "Ya", "Sesuaikan", "Rekening koran / dokumen modal"),
    ("Pendanaan dijanjikan", "Belum cair", 0, "Tidak", "Belum pasti", "Kontrak/komitmen"),
    ("Dividen/inflow operasional", "Belum pasti", 0, "Tidak", "Belum pasti", "Keputusan dividen/arus kas"),
    ("Sumber lain", "Ditinjau", 0, "Tidak", "Sesuaikan", "Dokumen pendukung"),
]
for row, values in enumerate(sources, 6):
    for col, value in enumerate(values, 1):
        ws.cell(row, col, value)
        body_cell(ws.cell(row, col), wrap=col in (1, 2, 6))
    input_cell(ws.cell(row, 3))
    ws.cell(row, 3).number_format = CURRENCY
    input_cell(ws.cell(row, 4))
ws["A11"] = "Total sumber tersedia"
ws["C11"] = '=SUMIF(D6:D9,"Ya",C6:C9)'
formula_cell(ws["C11"])
ws["C11"].number_format = CURRENCY
ws["A13"] = "PENGGUNAAN"
ws["A13"].font = Font(name="Aptos", size=12, bold=True, color=FOREST)
for col, value in enumerate(["Penggunaan", "Dasar", "Jumlah", "", "", "Catatan"], 1):
    ws.cell(14, col, value)
header(ws, 14, 1, 6)
uses = [
    ("Biaya pendirian", "Input", 0, "Dokumen biaya"),
    ("Biaya operasional 12 bulan", "Asumsi biaya × 12", "=Asumsi!D7*12", "Dapat disesuaikan"),
    ("Komitmen modal 12 bulan", "Asumsi", "=Asumsi!D6", "Kontrak/persetujuan"),
    ("Cadangan minimum", "Asumsi", "=Asumsi!D20", "Bukan pengeluaran; kebutuhan perlindungan"),
]
for row, (label, basis, amount, note) in enumerate(uses, 15):
    ws.cell(row, 1, label)
    ws.cell(row, 2, basis)
    ws.cell(row, 3, amount)
    ws.cell(row, 6, note)
    for col in range(1, 7):
        body_cell(ws.cell(row, col), wrap=col in (1, 2, 6))
    ws.cell(row, 3).number_format = CURRENCY
    if isinstance(amount, str) and amount.startswith("="):
        formula_cell(ws.cell(row, 3))
    else:
        input_cell(ws.cell(row, 3))
ws["A20"] = "Total penggunaan + cadangan"
ws["C20"] = "=SUM(C15:C18)"
formula_cell(ws["C20"])
ws["C20"].number_format = CURRENCY
ws["A22"] = "Selisih sumber tersedia − penggunaan"
ws["C22"] = "=C11-C20"
formula_cell(ws["C22"])
ws["C22"].number_format = CURRENCY
negative_format(ws, ["C22"])
ws["A24"] = "Total penggunaan + cadangan adalah kebutuhan pendanaan untuk periode analisis, bukan laba/rugi. Angka ini tidak langsung sama dengan posisi setelah cadangan pada sheet Asumsi."
ws.merge_cells("A24:F25")
ws["A24"].alignment = Alignment(wrap_text=True, vertical="top")
ws["A24"].fill = PatternFill("solid", fgColor=NOTE_YELLOW)
dv = DataValidation(type="list", formula1='"Ya,Tidak"', allow_blank=False)
ws.add_data_validation(dv)
dv.add("D6:D9")

# KPI
ws = wb.create_sheet("KPI")
setup_sheet(ws, landscape=True)
title(ws, "KPI dan Pemeriksaan", "KPI membantu pertanyaan; tidak otomatis menjadi penilaian kesehatan perusahaan.", 6)
for col, value in enumerate(["Kode", "Metrik", "Dasar", "Tekanan", "Arti", "Keputusan terkait"], 1):
    ws.cell(4, col, value)
header(ws, 4, 1, 6)
widths(ws, {"A": 10, "B": 30, "C": 22, "D": 22, "E": 38, "F": 38})
kpis = [
    ("K01", "Kas setelah komitmen", "=Asumsi!D19", "=Asumsi!E19", "Saldo dikurangi komitmen 12 bulan", "Kapasitas melanjutkan komitmen"),
    ("K02", "Cadangan minimum", "=Asumsi!D20", "=Asumsi!E20", "Biaya bulanan × bulan cadangan", "Target likuiditas"),
    ("K03", "Posisi setelah cadangan", "=Asumsi!D21", "=Asumsi!E21", "Kas setelah komitmen dikurangi cadangan", "Perlu sumber/ubah jadwal?"),
    ("K04", "Net burn operasional", "=Asumsi!D17", "=Asumsi!E17", "Biaya dikurangi inflow", "Pengendalian biaya/inflow"),
    ("K05", "Runway termasuk komitmen", "=Asumsi!D18", "=Asumsi!E18", "Saldo dibagi total burn", "Waktu menuju kebutuhan tindakan"),
    ("K06", "Bulan saldo terendah", '=MATCH(MIN(F5:F16),F5:F16,0)', '=MATCH(MIN(K5:K16),K5:K16,0)', "Indeks bulan, bukan tanggal kalender", "Fokus pemeriksaan kas"),
]
# Formula bulan saldo terendah harus merujuk sheet proyeksi.
for row, (code, label, base, stress, meaning, decision) in enumerate(kpis, 5):
    if row == 10:
        base = "=MATCH(MIN('Proyeksi 12 Bulan'!F5:F16),'Proyeksi 12 Bulan'!F5:F16,0)"
        stress = "=MATCH(MIN('Proyeksi 12 Bulan'!K5:K16),'Proyeksi 12 Bulan'!K5:K16,0)"
    for col, value in enumerate([code, label, base, stress, meaning, decision], 1):
        ws.cell(row, col, value)
        body_cell(ws.cell(row, col), wrap=col in (2, 5, 6))
    formula_cell(ws.cell(row, 3))
    formula_cell(ws.cell(row, 4))
    if row not in (9, 10):
        ws.cell(row, 3).number_format = CURRENCY
        ws.cell(row, 4).number_format = CURRENCY
negative_format(ws, ["C7:D7"])
ws["A13"] = "Catatan runway"
ws["B13"] = "Bila burn nol/negatif, runway dapat tidak terbatas secara aritmetika. Itu bukan jaminan bahwa komitmen, kontinjen, atau risiko khusus tidak akan memerlukan kas."
ws.merge_cells("B13:F14")
ws["B13"].alignment = Alignment(wrap_text=True, vertical="top")
ws["B13"].fill = PatternFill("solid", fgColor=NOTE_YELLOW)

# Checklist
ws = wb.create_sheet("Checklist")
setup_sheet(ws, landscape=True)
title(ws, "Checklist Bukti dan Validasi", "Status menunjukkan proses verifikasi, bukan persetujuan investasi.", 6)
for col, value in enumerate(["ID", "Pemeriksaan", "Status", "Pemilik", "Bukti / tautan", "Tanggal tinjau"], 1):
    ws.cell(4, col, value)
header(ws, 4, 1, 6)
widths(ws, {"A": 10, "B": 40, "C": 20, "D": 22, "E": 45, "F": 20})
checks = [
    ("C01", "Saldo bank direkonsiliasi"),
    ("C02", "Legalitas dan sumber dana diverifikasi"),
    ("C03", "Komitmen kontrak dan persetujuan tersedia"),
    ("C04", "Biaya tetap didukung anggaran/kontrak"),
    ("C05", "Inflow tidak memuat pendapatan belum pasti"),
    ("C06", "Cadangan minimum disetujui"),
    ("C07", "Skenario tekanan diuji"),
    ("C08", "Pendanaan belum cair dikeluarkan dari kas tersedia"),
    ("C09", "Model diperiksa ulang"),
    ("C10", "Keputusan dan pemilik terdokumentasi"),
]
for row, (code, check) in enumerate(checks, 5):
    for col, value in enumerate([code, check, "Belum", "", "", ""], 1):
        ws.cell(row, col, value)
        body_cell(ws.cell(row, col), wrap=col in (2, 5))
    input_cell(ws.cell(row, 3))
    input_cell(ws.cell(row, 4))
    input_cell(ws.cell(row, 5))
    input_cell(ws.cell(row, 6))
dv_status = DataValidation(type="list", formula1='"Belum,Dalam proses,Terverifikasi,Tidak berlaku"', allow_blank=False)
ws.add_data_validation(dv_status)
dv_status.add("C5:C14")
ws.auto_filter.ref = "A4:F14"

# Log Perubahan
ws = wb.create_sheet("Log Perubahan")
setup_sheet(ws, landscape=True)
title(ws, "Log Perubahan Model", "Setiap perubahan material harus dapat ditelusuri. Versi disetujui tidak diedit langsung.", 7)
for col, value in enumerate(["Versi", "Tanggal", "Pembuat", "Perubahan", "Alasan", "Pemeriksa", "Persetujuan"], 1):
    ws.cell(4, col, value)
header(ws, 4, 1, 7)
widths(ws, {"A": 12, "B": 18, "C": 22, "D": 42, "E": 36, "F": 22, "G": 22})
for row in range(5, 25):
    for col in range(1, 8):
        input_cell(ws.cell(row, col))
        ws.cell(row, col).alignment = Alignment(wrap_text=True, vertical="top")
ws["A5"] = "1.0"
ws["B5"] = "2026-12-26"
ws["C5"] = "Concept Blueprint"
ws["D5"] = "Buku kerja awal dengan angka contoh"
ws["E5"] = "Menguji struktur perhitungan"
ws.auto_filter.ref = "A4:G24"

workbook_path = OUTPUT_DIR / "padi-capital-group-model-keuangan.xlsx"
wb.save(workbook_path)

csv_path = OUTPUT_DIR / "padi-capital-group-asumsi.csv"
csv_path.write_text(
    "\ufeffKode;Parameter;Satuan;Dasar;Tekanan;Status bukti;Catatan\n"
    "A01;Saldo awal;IDR;10000000000;10000000000;Belum diverifikasi;Contoh ilustratif\n"
    "A02;Komitmen modal 12 bulan;IDR;4000000000;4000000000;Belum diverifikasi;Contoh ilustratif\n"
    "A03;Biaya tetap per bulan;IDR/bulan;500000000;500000000;Belum diverifikasi;Contoh ilustratif\n"
    "A04;Inflow operasional per bulan;IDR/bulan;0;0;Belum diverifikasi;Jangan masukkan dividen belum pasti\n"
    "A05;Cadangan minimum;bulan;6;6;Belum diverifikasi;Contoh ilustratif\n"
    "A06;Faktor biaya;pengali;1,00;1,15;Belum diverifikasi;Contoh tekanan\n"
    "A07;Faktor inflow;pengali;1,00;0,80;Belum diverifikasi;Contoh tekanan\n",
    encoding="utf-8",
)

print(f"Created {workbook_path}")
print(f"Created {csv_path}")
