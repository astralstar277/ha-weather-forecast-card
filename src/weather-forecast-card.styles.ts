import { css, unsafeCSS } from "lit";
// @ts-expect-error: Will be loaded as string from parcel bundler
import * as customStyles from "bundle-text:./weather-forecast-card.css";

export const styles = css`
  ${unsafeCSS(customStyles)}

  /* The header displays local Kiwifruit measurements, not the Met.no
     condition. Hide the external condition icon and description. */
  .wfc-current-conditions > wfc-weather-condition-icon-provider,
  .wfc-current-state {
    display: none;
  }
  .wfc-current-conditions {
    align-items: center;
  }
  .wfc-name-state {
    min-width: 0;
    flex: 1 1 auto;
  }
  /* This fork is tailored to the Chortero station. Replace the displayed
     weather entity name without changing the entity used for forecasts. */
  .wfc-name-state .wfc-name {
    font-size: 0;
  }
  .wfc-name-state .wfc-name::after {
    content: "Wetterstation Chortero";
    font-size: 1rem;
    font-weight: 600;
    color: var(--primary-text-color);
    white-space: normal;
  }
  .wfc-current-primary-secondary {
    flex: 0 0 auto;
  }
  .wfc-current-secondary-info {
    display: none;
  }

  /* Clearly identify the independent forecast source. */
  .wfc-forecast-container::before {
    content: "Vorhersage Charopo · Met.no";
    display: block;
    font-size: 0.8rem;
    color: var(--secondary-text-color);
    padding: 4px 0 8px;
  }

  /* Preserve the existing compact daily forecast layout. */
  .wfc-container {
    --wfc-min-item-width-simple: 56px;
  }
  .wfc-forecast-condition-label {
    box-sizing: border-box;
    width: 100%;
    min-height: 2.7em;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    font-size: 0.75rem;
    line-height: 1.25;
    overflow-wrap: anywhere;
    padding: 2px 2px;
  }
`;
