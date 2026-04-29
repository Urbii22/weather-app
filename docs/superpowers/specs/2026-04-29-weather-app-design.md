# Weather App Design

## Summary

Build a responsive weather web app designed primarily for Burgos, with manual city search, real-time weather data from a free and easy-to-integrate provider, and a premium visual style that remains clear, ordered, and easy to understand. The experience should feel atmospheric and polished without sacrificing readability.

## Goals

- Show current weather for Burgos on first visit.
- Remember the last searched city for future visits.
- Present hourly and daily forecasts clearly.
- Include hourly feels-like temperature within the hourly forecast.
- Feature a real-time or near-real-time radar block prominently.
- Keep the interface visually striking while preserving a serious, premium tone.
- Work well on both mobile and desktop.

## Non-Goals

- Native mobile app support in the first version.
- User accounts or cloud sync.
- Hyperlocal notifications or background alerts.
- Historical weather analytics.

## Product Direction

The product should combine two qualities:

- Operational clarity: users should understand the weather quickly at a glance.
- Controlled visual impact: the app should feel rich, atmospheric, and premium.

The interface should not look like a generic dashboard. Visual identity should come from dynamic backgrounds, carefully chosen typography, strong hierarchy, and elegant weather presentation. Data should stay easy to scan even when the visuals are expressive.

## Primary Audience and Usage

The app is intended mainly for checking weather in Burgos, while still supporting manual search for other cities. The default use case is opening the app, checking current conditions, seeing the next hours, reviewing the next days, and consulting radar when precipitation matters.

## Core Experience

### Initial Behavior

- On first visit, load Burgos by default.
- On later visits, load the last searched city if one is stored locally.
- Do not request browser geolocation by default.
- Keep manual search available at all times.

### Main Screen Structure

#### 1. Hero Section

The top section should include:

- City name
- Current temperature
- Current weather condition
- Current feels-like temperature
- Daily high and low
- Brief textual summary of the day
- Key precipitation signal if available

This section should carry the strongest visual identity through atmospheric backgrounds and premium layout, while keeping the main weather numbers immediately legible.

#### 2. Hourly Forecast

The hourly forecast should present:

- Hour
- Temperature
- Feels-like temperature for each hour
- Rain probability or intensity
- Weather condition and icon

The layout should be highly scannable and visual, likely as a horizontally browsable row on mobile and a more expansive timeline or card strip on larger screens.

#### 3. Daily Forecast

The daily forecast should present:

- Day label
- Weather condition
- Minimum and maximum temperature
- Rain probability

It should be easy to compare days quickly without overwhelming the screen.

#### 4. Radar Block

The radar should be a prominent module on the main screen rather than a hidden extra. It should show real-time or near-real-time precipitation context for the current area and be especially useful for Burgos.

If the chosen free weather provider does not include a suitable radar layer directly, the architecture should allow a separate radar embed or integration without disrupting the rest of the app.

#### 5. Additional Detail Section

Secondary weather data should include:

- Wind
- Humidity
- UV index
- Pressure
- Visibility
- Other supporting metrics if available from the provider

This section should feel informative but not cluttered. It should complement the main forecast rather than compete with it.

#### 6. Search

Search should be visible and fast to use. It should support changing the city manually and updating all dependent modules, including hero data, forecasts, and radar context where possible.

## Visual Design Direction

### Tone

The interface should feel:

- Premium
- Serious
- Visual
- Modern
- Easy to understand

It should avoid both bland utility styling and overly flashy presentation.

### Visual Principles

- Use strong hierarchy so the most important numbers are always obvious.
- Use atmospheric color and backgrounds to reflect weather conditions.
- Use expressive, premium typography rather than default-looking UI fonts.
- Preserve clean spacing and ordered composition so visual richness does not become noise.
- Make data modules feel editorial and intentional, not like interchangeable widgets.

### Responsive Behavior

#### Mobile

- Vertical flow with clear section stacking
- Large, readable key data
- Swipe-friendly hourly forecast
- Radar visible without feeling buried

#### Desktop

- More editorial composition
- Better use of horizontal space
- Larger radar presence
- Forecast and detail panels arranged to support rapid comparison

## Data and Technical Direction

### Weather Data

Use a free and easy-to-integrate weather API for:

- Current weather
- Hourly forecast
- Daily forecast
- Supporting weather metrics

The implementation should isolate provider-specific logic so the API can be swapped later if needed.

### Persistence

Store the last searched city locally in the browser so the app can restore it on the next visit.

### Radar Strategy

Radar should be treated as a first-class feature, but because free providers vary, the app should support one of these strategies:

- Native radar data from the chosen provider, if available
- Embedded radar view from a compatible free source
- A modular radar integration that can be upgraded later

The important product requirement is that the user has a visible radar experience in the first version, even if the implementation path differs from the main forecast API.

## Architecture Guidance

The app should be organized into clear, replaceable parts:

- Weather provider layer
- Search and selected-city state
- Last-city persistence
- Current weather presentation
- Hourly forecast presentation
- Daily forecast presentation
- Radar module
- Secondary metrics module

This separation should make future provider changes and UI refinement easier.

## Error Handling

- If the weather API fails, show a clear fallback state.
- If cached or previously loaded city data exists, prefer a graceful degraded experience over an empty screen.
- If radar fails independently, keep the rest of the weather app working and communicate the radar issue locally within that module.
- If a searched city cannot be resolved, show a clear and user-friendly message.

## Performance Expectations

- Fast initial render for the default city
- Responsive city changes
- Avoid overly heavy visual effects that hurt usability
- Keep radar integration from blocking the rest of the page

## Testing Requirements

The first implementation plan should include tests or verification for:

- First load with Burgos as default city
- Persistence and restoration of the last searched city
- City search flow
- Current weather rendering
- Hourly forecast rendering including feels-like values
- Daily forecast rendering
- Radar module presence and failure handling
- Responsive behavior on mobile and desktop layouts
- API failure states

## Open Decisions Resolved in This Spec

- Platform: responsive web app
- Initial city behavior: Burgos on first visit, last searched city afterward
- Location access: not requested by default
- Search mode: manual search
- Data source direction: free and easy to integrate
- Main priorities: hourly forecast, daily forecast, real-time radar
- Hourly forecast detail: includes feels-like temperature by hour
- Visual direction: premium, serious, highly visual, and easy to understand

## Implementation Readiness

This scope is appropriate for a single implementation plan as long as radar integration is treated pragmatically and the first version focuses on a strong main screen experience rather than many secondary features.
