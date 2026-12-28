from typing import Any

from .forms import EventSearch


def base_data(request) -> dict[Any, Any]:
  data = {}
  data["searchForm"] = EventSearch()
  return data


def get_navbar_links() -> list[dict[str, Any]]:
  return [
    {
      "name": "Events",
      "match_keyword": "events",
      "icon": "bi-calendar-fill",
      "children": [
        {
          "name": "Events By Year",
          "url": "events",
          "id": "eventYear",
        },
        {"name": "Event Runs", "url": "runs"},
        {
          "name": "Events By Type",
          "url": "events_by_type",
          "kwargs": {"slug": "concert"},
        },
        {
          "name": "Events By Tag",
          "url": "events_by_tag",
          "kwargs": {"slug": "full-greetings"},
        },
        {"name": "Event Calendar", "url": "calendar"},
      ],
    },
    {
      "name": "Tours",
      "match_keywords": ["tours", "tour_legs"],
      "icon": "bi-bus-front-fill",
      "children": [
        {"name": "Tours", "url": "tours"},
        {"name": "Tour Legs", "url": "tour_legs"},
      ],
    },
    {
      "name": "Songs",
      "match_keyword": "songs",
      "icon": "bi-music-note-beamed",
      "children": [
        {"name": "Songs", "url": "songs"},
        {"name": "Lyrics", "url": "song_lyrics"},
      ],
    },
    {
      "name": "Locations",
      "icon": "bi-geo-alt-fill",
      "children": [
        {"name": "Venues", "url": "venues"},
        {"name": "Cities", "url": "cities"},
        {"name": "States", "url": "states"},
        {"name": "Countries", "url": "countries"},
      ],
    },
    {
      "name": "Relations and Bands",
      "match_keywords": ["relations", "bands"],
      "icon": "bi-person-fill",
      "children": [
        {"name": "Relations", "url": "relations"},
        {"name": "Bands", "url": "bands"},
      ],
    },
    {
      "name": "Releases",
      "match_keyword": ["releases", "nugs_releases"],
      "icon": "bi-vinyl-fill",
      "children": [
        {"name": "Official Releases", "url": "releases"},
        {"name": "Nugs Releases", "url": "nugs_releases"},
      ],
    },
    {
      "name": "Search",
      "match_keywords": ["search/notes", "search/advanced"],
      "icon": "bi-binoculars-fill",
      "children": [
        {"name": "Advanced Search", "url": "adv_search"},
        {"name": "Setlist Note Search", "url": "note_search"},
      ],
    },
    {
      "name": "Library",
      "match_keyword": "library",
      "icon": "bi-book-half",
      "children": [
        {"name": "Articles", "url": "library:articles"},
        {"name": "Article Search", "url": "library:article_search"},
      ],
    },
    {
      "name": "About",
      "icon": "bi-question-circle-fill",
      "children": [
        {
          "name": "News",
          "url": "blog:blog",
          "match_keyword": "blog",
        },
        {
          "name": "How to Support Databruce",
          "url": "support",
        },
        {
          "name": "About Site",
          "url": "about",
        },
        {"name": "Credits", "url": "credits"},
        {"name": "Updates", "url": "updates"},
        {
          "name": "Roadmap",
          "url": "roadmap",
        },
        {"name": "Contact Us", "url": "contact"},
      ],
    },
    {
      "name": "Other",
      "match_keyword": ["bruceyversion", "support"],
      "icon": "bi-book-half",
      "children": [
        {"name": "30 Days Of Bruce", "url": "thirty_days"},
        {"name": "Bruceyversion", "url": "bruceyversion:entries"},
      ],
    },
  ]


def navbar_context(request) -> dict[str, list[dict[str, Any]]]:
  return {"nav_links": get_navbar_links()}
