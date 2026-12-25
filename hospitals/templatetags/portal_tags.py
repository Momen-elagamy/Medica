"""Small helpers for the server-rendered pages."""
from django import template
from django.utils.translation import get_language

register = template.Library()


@register.filter
def loc(obj, field):
    """Return the Arabic field value when the active language is Arabic.

    Falls back to the English value when a translation is empty, so a half
    translated record never renders as a blank line.
    """
    language = (get_language() or "en").split("-")[0]
    value = ""
    if language == "ar":
        value = getattr(obj, f"{field}_ar", "") or ""
    if not value:
        value = getattr(obj, field, "") or ""
    return value


TITLE_PREFIXES = ("Dr.", "Dr ", "Prof.", "Prof ", "د.", "د ", "أ.د.", "أ.د ")


@register.filter
def initials(name):
    cleaned = str(name).strip()
    for prefix in TITLE_PREFIXES:
        if cleaned.startswith(prefix):
            cleaned = cleaned[len(prefix):]
            break
    parts = [part for part in cleaned.split() if part]
    if not parts:
        return "?"
    if ord(parts[0][0]) > 0x600:  # Arabic script: one letter reads better than two
        return parts[0][0]
    if len(parts) == 1:
        return parts[0][:2].upper()
    return (parts[0][0] + parts[-1][0]).upper()


@register.filter
def money(value):
    """Format a fee without a trailing .00."""
    try:
        number = float(value)
    except (TypeError, ValueError):
        return value
    if number == int(number):
        return f"{int(number):,}"
    return f"{number:,.2f}"


@register.filter
def loc_join(items, separator=", "):
    """Join a queryset of bilingual objects using the active language."""
    return separator.join(loc(item, "name") for item in items)
