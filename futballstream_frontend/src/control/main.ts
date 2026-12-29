/**
 * Control panel logic.
 * Loads today's fixtures and the current session settings from the
 * Main Service, then sends every streamer action back to it over HTTPS:
 * match choice, widget on/off, pin and drag positions, overlay show/hide.
 * The Main Service saves each change and pushes it to the overlay page.
 */

