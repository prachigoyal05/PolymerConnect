from io import BytesIO

from django.core.files.base import ContentFile
from django.template.loader import render_to_string
from xhtml2pdf import pisa


def generate_quotation_pdf(quotation):
    html = render_to_string(
        "quotations/quotation_pdf.html",
        {
            "quotation": quotation,
            "rfq": quotation.rfq,
            "items": quotation.items.select_related("product").all(),
        },
    )

    buffer = BytesIO()
    pisa.CreatePDF(html, dest=buffer)
    buffer.seek(0)

    filename = f"quotation_{quotation.id}_v{quotation.version}.pdf"
    quotation.pdf.save(filename, ContentFile(buffer.read()), save=True)
    return quotation.pdf
