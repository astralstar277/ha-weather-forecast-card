import { css, unsafeCSS } from "lit";
// @ts-expect-error: Will be loaded as string from parcel bundler
import * as customStyles from "bundle-text:./weather-forecast-card.css";

export const styles = css`
  ${unsafeCSS(customStyles)}

  /* Allow the current weather description to wrap rather than truncate. */
  .wfc-current-conditions {
    align-items: flex-start;
  }
  .wfc-name-state {
    min-width: 0;
  }
  .wfc-current-state {
    white-space: normal;
    overflow: visible;
    text-overflow: clip;
    overflow-wrap: break-word;
    line-height: 1.15;
  }
  .wfc-current-primary-secondary {
    flex: 0 0 auto;
  }

  /* Keep the locally measured current temperature prominent.
     Do not display the secondary forecast high/low in the header. */
  .wfc-current-secondary-info {
    display: none;
  }

  /* Fit seven compact daily slots when the card is wide enough.
     Narrow cards remain horizontally scrollable. */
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
