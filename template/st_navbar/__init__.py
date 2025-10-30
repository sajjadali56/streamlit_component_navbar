import os
import streamlit.components.v1 as components

_RELEASE = True

if not _RELEASE:
    _component_func = components.declare_component(
        "st_navbar", url="http://localhost:3001"
    )
else:
    parent_dir = os.path.dirname(os.path.abspath(__file__))
    build_dir = os.path.join(parent_dir, "frontend", "build")
    _component_func = components.declare_component("st_navbar", path=build_dir)

def st_navbar(
    logo_url=None,
    menu_items=None,
    background_color=None,
    text_color=None,
    custom_classes=None,
    custom_styles=None,
    key=None,
):
    """Bootstrap-based responsive navbar for Streamlit."""
    if menu_items is None:
        menu_items = [
            {"label": "Home", "link": "#home"},
            {"label": "About", "link": "#about"},
            {"label": "Contact", "link": "#contact"},
        ]

    return _component_func(
        logoUrl=logo_url,
        menuItems=menu_items,
        backgroundColor=background_color,
        textColor=text_color,
        customClasses=custom_classes,
        customStyles=custom_styles,
        key=key,
    )
