```text
Note: While I have posted updates in various places, I've never compiled them together like this. This is a somewhat broad overview of changes to the site. The version numbers are largely arbitrary, and definitely don't follow "best practices". This is being written well after the fact, and the numbers are just to mark progress.
```

I had intended to create "releases" on Github, but you can't easily backdate them. And this really isn't a project with "releases", so it wouldn't make sense.

# v0.1 (June 10, 2025)

First beta release of Databruce. Site was opened to a small group to test and give feedback.

# v0.11 (June 11, 2025)

- Added "users" page
- Added ability for users to change username/email
- Added "latest show" card to front page

# v0.12 (June 14, 2025)

- User Profile Updates
  - "Rare Songs" (<100 total plays) added
  - "Personal Premieres" added
  - "Most Played Not Seen" added
- Tour Detail page now shows songs in a given position (Opener/Closer)

# v1.0 (July 15, 2025)

First public release of the site. Site was locked behind a login and accounts only I could make while beta testing was underway. Had to get an email provider set up to send confirmation emails

- Event page style changes to look better on mobile
- Added autocomplete to navbar event search

# v1.01 (July 18, 2025)

- Login now redirects to previous page rather than home page

# v1.02 (July 21, 2025)

- Date filtering added to tables
- Advanced Search form improved on mobile
- Added short url creation to advanced search (thanks to Jerrybase for the idea)
- General layout changes
- Added About page

# v1.03 (August 26, 2025)

- Fixed "On This Day" home page card not updating with current date

# v1.04 (September 3, 2025)

- Updated Song page layout
- Updated Event page layout
- Updated Events page
- Rewrote About page

# v1.05 (September 8, 2025)

- Added "tour" column to event page
- Added colored markers to event setlist page to indicate "position" (show opener, show closer, etc.)

# v1.06 (October 25, 2025)

- Song Detail page loads faster
- Style changes, largely to "standardize" everything
- Added "Synthwave" theme from DaisyUI
- Added "Setlist Options" to Event Detail page, contained toggle to show/hide all setlist notes, as well as button to copy setlist as plain text.

# v1.10 (December 3, 2025)

- Added "Event Calendar" page, shows events and runs in a more visual manner
- Synthwave theme removed, wasn't a fan of it
- Added regex support to Table Search
- Tables are now responsive on mobile, putting everything in a child row instead of requiring horizontal scroll
- Release Detail page now groups tracks by disc

# v1.11 (December 8, 2025)

- Updated Event Detail, songs in setlist are now highlighted when hovering over an album in the "breakdown" card. (Credit to Dripfield.pro)
- Fixed Event Detail showing "null" for some gaps due to some shows not being counted
- Updated Event Detail layout, setlist card is wider

# v1.12 (January 4, 2026)

- (12/14) Added `changelog.md`, lists changes and versions. Versions prior to 1.1 were retroactively added, and shouldn't be considered accurate.
- (12/15) Added "Remember Me" check to the login form. This *should* keep you logged in for 2 weeks.
- (12/17) Fixed table SearchBuilder. Moved to a bootstrap modal so it would stay on screen and not get cut off by table.
- (12/17) Added tabs to event detail page. Main page is "overview", and the only other option is "notes". This will be the home of any extended notes/reviews/etc. about each show. Feature will be modelled after Speedrun.com "News" tab with a card for each item.
- (12/19) Fixed advanced search fields not properly searching. Some filters were missing so no matter what was typed the result set wouldn't filter correctly.
- (12/19) Added "First Friday" filter to the Nugs Releases page
- (12/19) Nugs Releases now show time of release if it is known. Thanks to Kieran Lane who tracked times for many of these releases.
- (12/19) SearchBuilder modal width fixed
- (12/22) Responsive Child Rows removed as they make screen size changes incredibly slow. Now tables on mobile will only show the most important columns.
- (12/22) "Setlist Slots" tables now fix date/location columns and have the positions scrollable.
- (12/22) Mistakenly removed "Original Artist" column from songs table. This has been fixed.
- (12/22) Fixed event table links not being clickable

# v1.13 (January 27, 2026)

- (1/6) Fix songs page search not finding originals not marked as such. It would initially match against the "category" being originals/covers, but if category was a studio album then it wouldn't find it (so filtering originals then searching for Racing gave no results.)
- (1/6) Update footer year
- (1/6) Update Event Detail, move "placeholder date" text under date row. Remove background color.
- (1/17) Fix "last" in setlist showing null for tour debuts
- (1/18) Added "show gap" to song detail page. Listing how many shows since it's last performance.
- (1/23) Fix song detail page snippet table not loading properly
- (1/27) Event Setlist now tallies tour count/total live, instead of having to pull values from a view.
- (1/27) Combined "Year by Year" and "Stats" into single tab on SongDetail page
- (1/27) SongDetail snippet table now has band, venue, and location
- (1/27) Songs Page fixed columns being too wide on mobile
- (1/27) Songs Page searchbuilder on Lyrics now works properly
- (1/27) Song Detail page year-by-year chart now resizes correctly
- (1/27) Reenable autocomplete on navbar event search

# v1.13.1 (January 28, 2026)

- (1/28) Song Detail: fix frequency causing "divide by zero" error when there are no events
- (1/28) Events: "setlist" is now an annotated calculated value instead of a stored value
- (1/28) Events: Year dropdown is now next to page title instead of other side
- (1/28) Events: Year dropdown height now limited to stay on page
- (1/28) Event Calendar: Year dropdown spacing fixed
- (1/28) Events: Year dropdown now starts at current year and descends, instead of ascending from 1965.

# v1.14 (Feburary 2026)

- Replaced `django_rest_framework_datatables` with a custom renderer/pagination.
- Redid how much of the backend works, many pages now load a bit faster
- All page links now match primary site color
- Layout has been redone on many pages, particularly in regards to card/column spacing.
- Added `columnControl` to datatables, allows for more flexible ordering/sorting. This allows for easier multi-column ordering, as well as it now being possible on mobile.
- "Setlist Slots" tables now hide empty columns. Things like "Set 1/2" on tours with a "Show/Encore" structure
- Theme Toggle is now a simple "light/dark" button instead of a dropdown menu.
- Every link now uses UUID instead of ID, if you have any bookmarks they will not work anymore.
- Redid how DataTables filter/order/search
- Event Search: Fixed location not being shown on Event Search
- User Profile: songs seen/rare now show first/last event you saw a song at
- "Songs" table on many detail pages now shows first/last event
- Event Calendar:
  - Fixed Event Runs not showing up
  - Improved loading time
  - Links now open in new tab by default
  - Added releases
- Added "success" indicator on Contact Form submit.
- Home Page featured/latest setlist now shows position indicators and notes
- Lyric Detail note now renders markdown if present
- Event Detail
  - Loading time improved.
  - Column ratio modified, setlist card is *slightly* narrower, and side column expanded.
  - Onstage has been moved to it's own tab, rather than being squished on the sidebar.
  - Album Breakdown: percentage is now of total number of songs instead of per album
  - Album Breakdown: clicking on row now expands list of songs. This also means the popup is gone.
  - Fixed tour counts showing 1 for all songs and shows.
- Style:
  - Table columns with dates now show day of week
  - Updates to many layouts, including style tweaks and fixing some odd colors.
  - Dark Theme colors updated slightly, better contrast on cards
  - Much tighter layout in regards to spacing. Less padding in tables, and font has been shrunken slightly. Allows for more rows visible at once on desktop.
  - Fixed table horizonal scrolling, was originally removed due to odd quirks with Datatables breaking mobile layouts.
- Release Detail:
  - Notes now show if present
  - Fixed `event_date` showing date and time instead of just date
  - Discs now show for all releases. If there is a "disc name" (Tracks 2), it is shown, otherwise just "Disc #". Defaults to "Disc 1" in most cases
- Advanced Search:
  - Performance improvements
  - Significantly reworked this, as it was an absolute mess
  - "band" is now when a band appeared at an event rather than solely if they're the "main" band for an event
- Setlist Note Search
  - Redid notes on the database, so this has been updated to match. Now searches all setlist notes.

# v1.15 (March 2026)

- [Event Detail] Updated page so that "note" and "album breakdown" only show on the "overview" tab, and are hidden on the other tabs (onstage, notes, links).
- [Event Detail] Added "Nugs" button back to event detail header
- [Advanced Search] Updated event type to allow multiple values to be searched.
- [Advanced Search] Event type field now styled to closer match default dropdown
- [Release Detail] Fixed event link using wrong ID
- [Release Detail] Changed track num to text to allow for Vinyl releases, which follow a different format than simply counting tracks.
- [Song Detail] Added snippet, opener, and closer count to info
- [Detail Pages] Added count badge to the tab buttons on most detail pages. This includes event count and song count for: Event Run, Tour, Tour Leg, Venue, City, State, Country. Tours also counts Tour Legs. This is loaded with the table, and will briefly show 0.
- All event and song tables have been made consistent in terms of column widths and ordering/searching.
- [Song Tables] These now pull songs listed as recording at private events in addition to songs during a "valid" set at a public show. This way, venues like the Record Plant will show all songs instead of 0.
- [Songs] Added opener/closer count to table
- [Setlist] Fixed double single quotes in song names. `"I''ve Been Everywhere" -> "I've Been Everywhere".`
- [Event Detail] Fixed onstage "note" column not showing notes
- [Songs] Fixed songs page search not searching song name and not showing certain songs.
- [Event Detail] Fixed gap calculation counting cancelled/postponed events.
- [Event Detail] Added "rumored" event type for events that were only rumored to have happened. This may be extended to events with little evidence that they happened.
- [Home Page] Readded the "upcoming events" table
- [Event Detail] Tweaked the font size/spacing on the album breakdown card
- [Home Page] Upcoming events card now includes current date when listing events
- [Home Page] Fixed updates "new band" broken link
- [Home Page] Fixed image having bottom rounded corners
- [City Search] Fixed bug where cities without states wouldn't show in results
- [Search] Updated search to ignore accented characters in query
- Added "Events by Type" page
- [Song Detail] Last Played now shows "latest event" instead of "0 show gap"
- [Event Calendar] Past releases now show on calendar, they appear as a no fill orange box compared to the filled orange box for new releases.
- [Band Detail] Added event count badge
- [Relation Detail] Added event count badge
- [Home Page] New home page image
- [Relation Detail] Born/Died now shows for many relations, least those with known birthdays.
- [Venue Detail] Added leaflet.js map to venue detail page. Most venues have addresses/coords, with those up through E having been manually checked.
- [Event Calendar] Added many birthdays to event calendar. Only those who've been a member of one of Bruce's bands are shown.
- [User Profile] Redesigned page slightly
- [User Profile] Added "albums" tab, which shows every studio album and the songs seen by the user
- [Band Detail] Fixed members event link not linking to event
- [General] Updated page titles and descriptions so that many show on opengraph embeds

# v1.16 (April 2026)

- [Fix] Fixed issues with signup and user adding shows
- [New Page] Added "News" page, which is basically a site blog
- [Style] Colors changed slightly. Badge/Button colors slightly different
- [Style] Light/Dark Theme Colors Updated Slightly
- [Style] Numerous style tweaks, using some elements from Hummingbird as I think it looks nicer.
- [Update] Cleaned up several API views, faster response on many
- [Home Page] Changed rendering of Upcoming/Recent/OTD Tables, no longer using Datatables.
- [Event Tables] Changed setlist icon to checkmark, removed true/false text
- [Band Detail] Added "note" card
- [Release Detail] Moved most items to cards
- [Song Detail] Updated year stats to pull from API
- [Releases] Fixed length not showing on table
- [Profile] Added count badge to nav tab buttons
- [Event Detail] Added "set times" card. This will show start/end time and duration of event if known. Times are shown in local time.
- [Event Detail] Link buttons now centered and evenly spaced
- [Event Detail] Album Breakdown no longer uses Datatables
- [Advanced Search] City search now shows country if no state
- [Advanced Search] Fixed issue where quotes in IDs would cause error
- [Blog Posts] Added `magnific-popup` to blog posts, images now have the same popup as my Github Pages site

# v1.17 (June 2026)

- 1 Year of Databruce!, Site first went public on June 10, 2025 in beta, and July fully public.
- [Song Detail] Fixed year stats bar chart not scaling properly with window
- [Song Detail] Updated layout of position cards, text now wraps
- [Event Detail] Adjusted event table column widths
- [User Profile] Added info row cards to user profile, removed from navigation buttons. Counts are done in views instead of tied to datatables
- [Event Detail] Added user list on hover to attended button
- [Adv. Search] Fixed advanced search control spacing on mobile being busted
- [General] General code cleanup, removed some unnecessary code to reduce queries
- [User Profile] Added "change password" section
- [User Profile] Added "discord name" to user profiles. Can be used in conjunction with Brucebot to display your own stats or another users stats.
- [Event Detail] Updated setlist positions. Originally had them set semi-automatically, but found it was too much of a mess. With many positions being wrong (marking show opener/closer when Bruce only appeared for 2 songs mid-set). These are now set manually.
- [Event Detail] Added "Event Info" card. Extended info about event that doesn't fit in header. Currently it is a current event num/total for tour, leg, and venue. More will likely be added eventually.
- [General] Fixed spacing on navbar login button
- Add custom 404 page.
- Add custom 500 page, also has link to contact and email if needed.
- [Events] Fix issue where the "year" filter accepted any value rather than complete years.
- [Venues] Fixed venue name/detail being wrong way around on many venues
- [Venue Detail] Moved address to map tab
- [Venue Detail] Added "Same Address As" to note card, lists venues at the same physical location.
- [Venues] Added "child venues". Venues that are all at the same "location" (like studios at Rockerfeller Plaze, or different places on a college campus like Monmouth).
- [Venue Detail] Events are now listed for that venue AND any child venues.
- [Event Detail] Badge added to mark top 10 longest shows.

# v1.17.1 (June 16, 2026)

- Fixed issue where profiles with no events would cause an error when attempting to view profile page.
- Fixed Advanced Search Song dropdown not including original artist. So "Fire (Jimi Hendrix)" and "Fire (Bruce Springsteen)" would show up as the same "Fire".

# v1.18 (July 6, 2026)

- [User] Signup now requires answering a verification question.
- [Event Detail] Minor page redesign, header updated date/artist to be bigger size while shrinking venue/city. Very much inspired by WTED Archives.
- [Event Detail] New "Stats" tab. Show stats like venue/tour/tour leg/etc have been moved from overview sidebar to here. Stats tab layout inspired by speedrun.org.
- Box Office Data is now part of Databruce! This data was manually compiled from Billboard Magazine and Pollstar Magazine. Events now have how many tickets sold, min/max price, price range and promoter company. If an event is part of a "run", then the data is a aggregrate of all shows on the run. The data pulled gives info on shows from 1976 up through 2026. 2023-26 had to be pulled from "touringdata.org", and doesn't list ticket prices. Pre-1976 data doesn't seem to have been published anywhere.
- [Event Detail] Album cover images now show in-place of their names on the album breakdown. The list of songs will also show on hover as well. Clicking will still expand a list like before. Idea borrowed from Dripfield.pro.
- [Event Detail] Album breakdown now changes the progress bar color if the album is "complete" at a show. I couldn't have both the album image AND the complete badge without the layout breaking.
- [Event Detail] Updated "show times" card. This contains the scheduled time (from ticket stub), actual start/end time if known, and show length (dependent on the previous being present). Times were pulled from ticket stubs sourced from Brucebase, and are shown in venue local time. To speed up the process, AI was used to first OCR the stub images to extract the times. This data was then reviewed and corrected manually before being inserted into the database.

# v1.18.1 (July 15, 2026)

- Cleaned up API code. Reduced response size and as a result many pages have seen improvements in API
- Songs Snippet Tab now shows setlist notes
- Card Header tabs have been redesigned to no longer use buttons but tabs
- Album Breakdown will no longer mark an album as "complete" if all songs present but NOT in sequential order.
- Event Table now shows city/state under venue name
- Event Table now shows Tour Leg under Tour name
- Added setlist image generation to Event Details page under the "Setlist Options". This will generate an image of the setlist and show info and prompt you to download. Image generation is done entirely in browser, and *should* work on most browsers. Consider this to be a beta addition for the time being.
- Fixed event search not returning correct results for date only.

# v1.18.2 (July 17, 2026)

- All Datatables have had their controls replaced with custom controls for filtering/search.
  - DTs built-in controls are inflexible and hard to work with. They can't be easily styled or moved, and often don't respond well to different screen sizes. Additionally adding new filters/controls is a PITA with how DT handles them.
  - Replacing them with custom fields gives me more flexibility. I can style them how I want, place them wherever, and have much more control over their functionality.
- The "page length" dropdown has been removed. All tables default to 50 rows now, which is great for nearly every table minus the larger song/location tables.
- In addition to the event tables having a "publicity" filter, other tables have gotten similar dropdowns as well. More will likely be added over time.
  - Song tables have an Original/Cover songs filter dropdown
  - Tours can now show/hide all the "Misc" tours
  - Bootlegs can filter recording type (AUD/SBD)
- Nearly all of the event/song tables have been simplified, consolidating all of them into functions with common settings. Makes it much easier to work with.
- Fixed the "included songs" table on the song detail page. It was working but not finding all songs and only showing a count of 1 regardless of the actual number.
- Event Table publicity filter now orders by event date before searching
- Update table filters to sort table before applying filter.

# v1.19 (August 5, 2026)

- General code cleanup, moved a lot of JS to their own files.
- Event Detail tables no longer use DataTables, instead just using Vanilla JS/JQuery. DT is very inflexible and the setlist table in particular has given me a ton of grief. Rewriting it to use JS just made things easier.
- Updated DataTables to 3.1
- Shrunk Album images down to 300px, replaced `default` with an SVG
- Replaced `html2canvas.js` with `snapdom.js`. Easier to work with and less issues.
- Standardized table controls and table layouts.
- Moved navbar to it's own partial file, fixed many missing accessibility attributes.
- Rewrote `albumBreakdown` to work a little nicer.
- Added custom table creation code, modelled after DataTables. Currently only in use on EventDetail page, might flesh out and add everywhere.
- Numerous style tweaks.
- Setlist Table widths have been fixed
- Add placeholder to setlist table while loading.

# v1.19.1 (August 10, 2026)

- Updated site to Django 6.1
- Improved User Album Breakdown and Setlist Breakdown views, they now load a bit faster
- User Album Breakdown now makes use of the `Masonry` library. Which means that the cards will nest together regardless of height.
- User Album Breakdown style tweaks, album art is now shown if present. Inspired by WTED Archives.
- Improved eventSearch, fixed issue where artist/venue didn't show.
- Fixed songDetail page showing "Original Artist" when empty
- Fixed songDetail page showing "None%" for frequency
- Fixed eventDetail showing Radio Nowhere button when there are no shows in that collection for the event.
- Added `user` filter to Setlist Breakdown, no clue what I'll do with it but it is there now.
- Added `Tags` model for events, unpopulated right now but plan to add event tags later.
- Datatables now have a colored indicator for sorted column. Right now it is a blue stroke at top/bottom. Inspired by tdarr's interface.

# v1.19.2 (August 11, 2026)

- Cleaned up several more API views/filters
- Added `Event Tags`. These are tags that can be added to events for marking certain attributes about an event. Right now the list mostly consists of marking Full Album Performances, with some others added in. Inspired by Jerrybase.
- Added view for Event Tag
- Improved `Setlist Note Search`, now a tad faster.
- All tables on User Profile page are now consistent, and also have the "count" column populated again.
- Added `Event Tag` as a searchable field on Advanced Search
- Removed button row on EventDetail header. These have been moved to the "Links" tab

# v1.19.3 (August 12, 2026)

- Style tweaks, updated table head to highlight when that column is sorting
- Updated EventDetail to get user list and count via JS instead of Django
- updated EventDetail tags to link to that event tag page
- modified urls to work with trailing slash or none
- added `events_by_tag` to navbar

# v1.19.4 (August 13, 2026)

- Advanced Search migrated to API, should be basically identical to the normal but consider it beta.
- Changed Event Type to allow for multiple types per event. Each still only has 1 for the timebeing.
- Removed `Unknown Venue`, which was a default venue for completely unknown events. The 3 events there were moved to known venues or ones marked `unknown, city`.
- `Tours` updated to add note about Misc. Tours.

# v1.19.5 (August 15, 2026)

- "Featured Show" on the home page now defaults to a select show from this day in history. Certain qualifers are used to pick the show:
  - Must have a setlist
  - Tour must not be: Broadway, or a Misc. tour
  - Setlist must be confirmed, meaning a recording exists or very reliable recollection
- New site logo! Been kicking around ideas as I wanted a proper logo for the site. Settled on this which I think doesn't look bad.
- Fixed issue where event type `Interview` wasn't loading properly.
- Redid all favicons to match new logo
- Fixed issue with setlist image generation not working due to changes in setlist view API
- Updated home page:
  - Removed band image
  - Removed list of updates
  - Moved to 2 column layout
  - Added full new logo

# v1.19.6 (August 17, 2026)

- Changed column names for tours/runs/tour legs, update pages to match
- Changed setlist card header functionality
- Updated home page to add counts of items
- Further updated columns, all event count columns are now "num_events"
- Update advanced search to still filter for both songs in a NOT followed_by query

# v1.19.7 (August 18, 2026)

- Updated advanced search to fix "NOT" fields still filtering on those fields. NOT fields also display properly again.

# v1.19.8 (August 19, 2026)

- Change field type on some serializers
- Remove unnecessary field types from serializers
- Update short url creation
- Change adv search path on home page "On This Day" card

# v1.20 (September 8, 2026)

## Added

- Added the Databruce Library, a collection of Bruce-related articles sourced from various places.
- Added "Article Search", which allows for full text searching of the above article library.
- Added better pagination controls to blog and library pages
- Added new endpoints for Advanced Search, these should be much more responsive due to limiting the fields gotten through select2.
- Added Continent search field to Advanced Search
- Added Continent search filter to event and adv search API
- Added "Full Album Performance" tag to mark all shows with a full album performance in running order.
- Added articles from GreasyLake Article Vault to the article library. Some of these are in Spanish/Norwegian, and contain encoding errors I am unable to fix.
- Added all press releases from ShoreFire Media to article library.
- Added "Bruceyversion" song version submission and voting
- Added "Latest Show" card to home page
- Added language and excerpt to articles
- Added article tab to event detail page, also displays count of articles. This tab is hidden if no articles available for event.
- Event search can be opened by pressing CTRL/CMD + K, much like how search works on other sites like Bootstrap.
- Added Event reviews/ratings
- Added alternate list view for Event Details

## Changed

- Refactored app. Models and Views are now grouped by subapp
- Numerous style tweaks. Moved the theme colors to their own files to make per-theme changes easier
- Setlist Note Search is now a table rather than a form leading to a new page.
- Setlist Breakdown now shows for all events, whether public or not
- Changed some model choices over to TextChoices, cleaner that way
- Updated Article Search so titles are weighted more favorably in results
- Restrict "Users" page to logged in users only. User Profiles can still be viewed
- Home Page setlist changed "Bust" to "Bustout"
- All buttons and badges switch to the "subtle" style in dark mode
- Bruceyversion entry form now redirects to entry detail on successful submission
- Bruceyversion entries are now entered into a moderation queue before being visible on the list page
- Articles now have a "language" column
- All articles in library now have Category set
- Added library collection page
- Updated all nav-link sections to be consistent in style
- Changed how forms handle user info
- User Profile Table updates:
  - Songs Seen "count" column is now "Times Seen"
  - Most Played Not Seen "count" column is now "Total Plays"
  - Rare Songs "count" is now "Times Seen", and added "Total Plays" column.
- Event Detail Changes:
  - Setlist Table now hides columns on mobile. Only badges for important attributes are shown.
  - Moved the add show button and user count to a card on the sidebar. Having it in the header was a PITA with spacing/layout. Used similar layout to WTED Archives.
  - Header now no longer needs flex-grow/shrink, removed these wrapping divs

## Removed

- Removed duplicate songs from SetlistBreakdown
- Removed `official` and `nugs` columns from Events table. Many events belong to more than one official and/or nugs release

## Fixed

- Fixed some pages looking off on mobile due to missing bootstrap column div.
- Fixed issue where hitting enter on Event Search modal would direct to API response page
- Fixed numerous issues with Bruceyversion
  - Entry submission fixed
  - Entries list wraps text properly
  - Entry submission and comments now capped at 5000 chars
  - Page/Open Graph description now shows a truncated entry instead of none
  - Entry list votes counter updated to show entry votes instead of user votes
- Fixed issue with Relation Detail not loading if relation has no bands
- Signup page had no opengraph description
- Fixed advanced_search issue where start_date would cause an error

# v1.21 (September 18, 2026)

## Added

- Keyboard input for Event Search modal. Arrow Keys to navigate, Enter to select.
- Home page now caches OTD and Featured Show

## Changed

- Changed Event List view to use cards instead of just text. Also added a button for logged in users to add a seen show to their profile.
- Event List Cards cleaned up and redesigned.
- Event List view now uses JS to render the cards, massively speeding up the page load.
- Massive CSS cleanup, Moved all theme colors into their own separate files. `style.css` now only contains normal placement CSS. `dark.css` and `light.css` contain all theme colors and attribute color values. Should make adding new themes easier maybe? Was annoyed with the limited CSS variable style from Hummingbird.
- Event Search Modal is now centered and is a bit faster. Also has clear input button.
- Navbar buttons now open their dropdowns on hover. Also updated the colors on those.
- Cleaned up nearly every page with table. Table controls/tabs are now separated from the cards, and the only thing in the card is the table. This will eventually lead to having card view on every page but not at this time
- All pages with event tables now show cards on mobile and table on desktop
- All tables now have controls moved outside of the table container
- All tables mobile view now hides unnecessary columns to reduce scrolling
- Article Search redesigned result cards and pagination

## Fixed

- Fixed advanced search NOT filtering, wasn't working right
- Fixed Calendar show events not showing up
- Fixed broken Calendar styles

# v1.22 (September 21, 2026)

## Added

- Added "originals/covers" dividers to advanced search song dropdown

## Changed

- All event/song tables now hide search/filters under a collapsable dropdown
- Tour Legs and slots tables now show all results without pagination
- Events Year selector changed to a standard Select element which works better on mobile

## Removed

## Fixed

- Advanced Search fixed with some odd queries, might need wider testing

# v1.23 (September 22, 2026)

## Fixed

- Fixed issue where invalid Bruceyversion entry would lead to an error instead of 404
- Fixed N+1 Query issue on the blog main page due to a missing `.select_related()`.

# v1.24 (September 23, 2026)

## Added

- Added Nugs Release essays written by Erik Flannigan, pulled from Nugs blog
- Added lengths to Nugs Releases, pulled from Nugs API
- Added show lengths to shows with a Nugs Release. While these are mostly correct for post-Reunion shows, pre-Reunion might be off since the recordings don't account for set break/intermission (which are of an unknown length).

## Changed

- Changed several Public Rehearsal shows to have "Public Rehearsal" as the set name for the whole show.
- Filter Toggle on event table now has an arrow and changing text to reflect open/closed state

## Removed

## Fixed

- Fixed home page setlist notes not joining with semicolon

# v1.25 (September 24, 2026)

## Added

- Added "overview" to profile page. This has several cards for song based stats like "most played not seen" and "rare songs". These cards also allow for copying list to clipboard. Feature taken from WTED Archives.

## Changed

- Navbar links now change color on hover rather than background

## Removed

- Removed "Rare Songs" and "Most Played Not Seen" tables from User Profile. These have been changed to cards on the "overview" tab.

# v1.26 (September 25, 2026)

## Changed

- Lightened shade of primary color text.
- Changed Event Run URLs to use slugs instead of UUID.
- Changed Tour URLs to use slugs instead of UUID.
- Changed Tour Leg URLs to use slugs instead of UUID.
- URLs for Locations, Relations, and Bands will all be converted to use Slugs instead of UUIDs.

## Removed

- Removed Political Tour Legs (Forward, Fresh Start for America). Really no point as many of these are only a few shows and not really part of a "tour" persay. They're still grouped under a "Political Rallies" tour, but the legs aren't needed.

# v1.27 (September 28, 2026)

## Changed

- All tables have had their controls moved to a collapse element.
- Disabled pagination on some tables when not really needed. Tables like Countries/States, as well as tour legs.
- Tour Leg table now groups results by Tour

# v1.28 (September 29, 2026)

## Added

- Added slug field to bands
- Added slug field to venues

## Changed

- Cleaned up API fields best I could, some are still a bit slow
- Changed bands to use slugs instead of UUIDs for URL
- Changed venues to use slugs instead of UUIDs for URL
- Updated songs page to be a table, improved performance
- Updated "Users" page with new layout

# v1.29 (October 1, 2026)

## Changed

- Optimized AlbumBreakdown and SetlistSongs serializers, greatly reduced load time
- Home page redesign. Single column and repositioned some things
- Redid some of the theme colors. Removed the `outline` button as it was unused.

## Fixed

- Fixed issue where removing shows from profile didn't work
- Fixed missing categories from profile song table

## Added

- Added num_events, num_songs and first/last event to the users model. Rather than tallying these on the fly they're stored in the DB now.

# v1.30 (October 6, 2026)

- 1.30 update
- Added BuyMeACoffee donation link
- Redid User Profile page
- Moved all table controls to be under collapsable header
- Many detail page URLs use slugs instead of UUIDs now

# v1.31 (October 13, 2026)

## Fixed

- Fixed notes search page layout, move controls to collapse
- Fixed album breakdown marking non albums as complete (originals/covers)

## Added

- Added Website URL, Wikipedia URL, and Capacity to venues if present on Musicbrainz

## Changed

- Updated color of dark theme muted text
- moved Venue links to info card

# v1.32 (October 15, 2026)

**Note:** Site made public on Facebook and BTX

## Fixed

- Fixed issue where profile song stats were incorrect

## Changed

- Updated user profile "Songs" tab to have consistent song table controls
- Changed style of Song Table "collapse" control from secondary to neutral

# v1.33 (October 17, 2026)

## Added

- Added "About" and "Support" pages

## Fixed

- Fixed issue where "Originals" and "Covers" would show as "complete" in the event detail album breakdown

## Changed

- Redesigned mobile offcanvas navigation to be easier to use. This affects both main navigation as well as the user menu sidebar.
- Moved theme toggle to footer.
- Theme toggle now has "auto" option which respects system preferences.
- User Settings page redesigned.
- Style tweaks

# v1.34 (October 20, 2026)

# Added

- Finally added proper credits page, which were present throughout other pages like "about"
- Added arrow icon to indicate external links

# Changed

- External links now open in new tab by default
- Cleaned up support page, added actual links
- Style tweaks

# v1.35 (October 28, 2026)

## Added

- 30 Days of Bruce added, will start on November 1st

## Fixed

- Fixed issue where event dates would show wrong day. The time was never set so many days would be off 1 (Friday -> Thursday) due to the timezone conversion.
- Fixed missing pagination on Setlist Notes Search

## Changed

- Add show button on Event Detail page no longer refreshes entire page when adding/removing event.
- Upon marking show as "attended", the review popup will show. You don't have to review and can close/tap out of it.
- Changed some button styles

# v1.36 (October 30, 2026)

## Fixed

- Hopefully fixed date handling for 30 Days of Bruce
- Articles table loads faster
- Article detail view note card padding fixed

## Changed

- Articles table controls rearranged slightly

# v1.37 (November 1, 2026)

## Fixed

- Signup flow redone, form layout tweaked to better communicate error fields
- [30 Days of Bruce] Main page tweaks, previous days answer now shows
- [30 Days of Bruce] Entries fixed. Users can submit as many entries as they want, but new ones will overwrite old. Days have been added to the entries to tell them apart.

# v1.38 (November 10, 2026)

## Added

- Added `django_compressor`, which combines/minifies JS/CSS. Should improve page loading and fix issues with old scripts being cached.

## Changed

- Finished rewriting most if not all JQuery code as Vanilla JS. Different pages used a mix of both for reasons I can't recall. Advanced Search is still mostly JQuery due to Select2, but once I get around to figuring an alternative that too will be redone.
- Cleaned up dependencies, removed unneeded ones
- Reorganized scripts/stylesheets

## Fixed

- Fixed missing "last_date" on the cities page table
- Fixed second paging controls on many tables not working

# v1.39 (November 12, 2026)

## Added

- Added "new item" buttons to many views
- [Database] Added latest Nugs Release and corresponding essay

## Fixed

- Fixed issue where setlist image would be missing logo/assets
- Fixed missing data on setlist image
- Fixed missing "track" on release details track table

## Changed

- Redesigned top navbar. Still the same on mobile but on desktop it is now two rows, with all links on the secondary one. I did this because it was getting crowded, and the positioning was messed up in some cases. The logo is now fixed left instead of center as it was never centered correctly with the uneven icons (1 on left, 2 on right).
- 30 Days of Bruce will now show a card instead of a text message when submit is successful. This will also show errors too which is good.

# v1.40 (November 13, 2026)

## Added

## Fixed

- [Bruceyversion] Fixed song id missing from form

## Changed

- [Bruceyversion] Submitting an entry for song/event that already has one will instead submit as a comment to that entry
- [Bruceyversion] Events are now filtered to only show public events
- [Bruceyversion] Refactored entry voting. You can now vote on your own entry.

# v1.41 (November 15, 2026)

## Fixed

- Took another swing at the advanced search. Always figure out some edge case that breaks everything and causes a rewrite. One of these days I'll really fix it. Maybe.
- Redid setlist image generation. Had an issue where the logo would randomly not appear and the setlist would do the same. Hopefully this new method is more reliable. Eventually I might add more info from the event detail page to this once I figure out a nice layout for it.

## Changed

- The onward efforts to switch to Vanilla JS continue.

# v1.42 (November 24, 2026)

## Changed

- All article detail links use UUID instead of slug. Slug still works, but UUID is default
- Event Search modal doesn't insert dashes for dates anymore. In theory it is nice if only dates are being input, but it's a full text search so it supports dates and other fields.
- Event Header Changes:
  - Adjusted font size clamping so its bigger
  - prev/next event buttons moved to card itself
  - Navigation links in the footer are now full width
- Relation links now use Slug instead of UUID

## Fixed

- Fixed album breakdown "expand all" button

# v1.43 (December 23, 2026)

## Added

- [Event Detail] Added "Also Appearing" card to the event detail page. This shows any artists who were also on the bill with Bruce at a given show.
- [Event Detail] Added a "Sellout" card to the Event Detail stats tab.

# Fixed

- Fixed venue name not showing in venue detail page title.
- Fixed missing "setlist" check on some event tables.
- [Event Detail] Fixed card wrapping on overview tab. The rating card was messed up on some screens.
- [Event Detail] Added "All Shows on Run" to info cards.

# Changed

- Removed event date match from event search modal. Was causing issues with the results.
- [Event Detail] Changed Prev/Next buttons. Moved them into the header card and changed their color. If there are no prev/next events then the respective button is now disabled. Very much influenced by WTED Archives.

# v1.44 (December 24, 2026)

## Changed

- [Articles] Category/Collection/Language filters changed from dropdowns to multiselect boxes. Multiple items can be selected at once and the search will look for all of them. There is also a clear button to reset the table.
- [Nugs Releases] Category filter (First Friday/Christmas/Tour Archive) changed to multiselect.

# v1.45 (December 28, 2026)

- [Navbar] Add secondary dropdown to "Events by Year" which shows all years laid out
- [Offcanvas] Add "Events By Year" under main button.
- [Event Table] Changing page now adds a param to the URL which will auto load the specified page.
- [Event Detail] Event Note font size increased
- [Event Detail] Fixed rating/set times cards not wrapping correctly on small screen
- [Table] First attempt at cleaning up datatable code.
