"""SustainStyle FA-2 prototype — Streamlit Community Cloud entry point.

Embeds the complete interactive HTML/CSS/JS app so every transition,
animation, and localStorage feature works identically inside Streamlit.
"""

from pathlib import Path

import streamlit as st
import streamlit.components.v1 as components

DIR = Path(__file__).resolve().parent

st.set_page_config(
    page_title="SustainStyle — Eco-Fashion Prototype",
    page_icon="🌿",
    layout="wide",
    initial_sidebar_state="collapsed",
)

st.markdown(
    """
    <style>
      #MainMenu {visibility: hidden;}
      header {visibility: hidden;}
      footer {visibility: hidden;}
      [data-testid="stHeader"], [data-testid="stToolbar"],
      [data-testid="stDecoration"], [data-testid="stStatusWidget"] {
        display: none !important;
      }
      .block-container {
        padding: 0 !important;
        margin: 0 !important;
        max-width: 100% !important;
      }
      div[data-testid="stAppViewContainer"] {
        padding: 0 !important;
        background: #EDF6F0;
      }
      div[data-testid="stVerticalBlock"] { gap: 0 !important; }
      iframe { border: none !important; }
      .stApp { background: #EDF6F0; }
    </style>
    """,
    unsafe_allow_html=True,
)


def _inline_app_html() -> str:
    """Read the static app and inline CSS/JS so Streamlit serves a single document."""
    html = (DIR / "index.html").read_text(encoding="utf-8")
    css = (DIR / "styles.css").read_text(encoding="utf-8")
    js = (DIR / "app.js").read_text(encoding="utf-8")
    if "</script>" in js:
        js = js.replace("</script>", "<\\/script>")
    html = html.replace(
        '<link rel="stylesheet" href="styles.css" />',
        "<style>\n" + css + "\n</style>",
    )
    html = html.replace(
        '<link rel="stylesheet" href="styles.css">',
        "<style>\n" + css + "\n</style>",
    )
    html = html.replace(
        '<script src="app.js"></script>',
        "<script>\n" + js + "\n</script>",
    )
    # Let the phone frame breathe inside the Streamlit iframe.
    html = html.replace("<body>", '<body class="embedded">', 1)
    return html


components.html(_inline_app_html(), height=920, scrolling=True)
