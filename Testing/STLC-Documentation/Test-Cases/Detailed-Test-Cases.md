# ANALOG CLOCK - DETAILED TEST CASES

All test cases initially have status Not Run.

| ID | Scenario | Input / Condition | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|
| AC-TC-001 | Application launch | Open application URL | Clock loads successfully | Pending | Not Run |
| AC-TC-002 | Clock face visibility | Load application | Clock face is visible | Pending | Not Run |
| AC-TC-003 | Hour hand visibility | Inspect clock | Hour hand is visible | Pending | Not Run |
| AC-TC-004 | Minute hand visibility | Inspect clock | Minute hand is visible | Pending | Not Run |
| AC-TC-005 | Second hand visibility | Inspect clock | Second hand is visible | Pending | Not Run |
| AC-TC-006 | Midnight position | 00:00:00 | Hands indicate 12 o'clock | Pending | Not Run |
| AC-TC-007 | Three o'clock | 03:00:00 | Hour hand points to 3 | Pending | Not Run |
| AC-TC-008 | Six o'clock | 06:00:00 | Hour hand points to 6 | Pending | Not Run |
| AC-TC-009 | Nine o'clock | 09:00:00 | Hour hand points to 9 | Pending | Not Run |
| AC-TC-010 | Noon position | 12:00:00 | Hands indicate 12 o'clock | Pending | Not Run |
| AC-TC-011 | Quarter past | 03:15:00 | Minute hand points to 3 | Pending | Not Run |
| AC-TC-012 | Half past | 06:30:00 | Minute hand points to 6 | Pending | Not Run |
| AC-TC-013 | Quarter to | 09:45:00 | Minute hand points to 9 | Pending | Not Run |
| AC-TC-014 | Second hand update | Observe for 5 seconds | Second hand advances | Pending | Not Run |
| AC-TC-015 | Minute hand progression | Controlled minute transition | Minute hand advances correctly | Pending | Not Run |
| AC-TC-016 | Hour hand progression | Controlled hour transition | Hour hand advances correctly | Pending | Not Run |
| AC-TC-017 | Smooth hand movement | Observe transition | Movement follows implementation | Pending | Not Run |
| AC-TC-018 | Hand pivot alignment | Inspect rotation | Hands rotate around clock centre | Pending | Not Run |
| AC-TC-019 | System time synchronization | Compare with system clock | Correct time is represented | Pending | Not Run |
| AC-TC-020 | Page refresh | Reload application | Hands initialize correctly | Pending | Not Run |
| AC-TC-021 | Browser resize | Narrow viewport | Clock remains usable | Pending | Not Run |
| AC-TC-022 | Long-running operation | Keep page open | Clock continues updating | Pending | Not Run |
| AC-TC-023 | Inactive browser tab | Switch tabs and return | Hands represent current time | Pending | Not Run |
| AC-TC-024 | Browser compatibility | Test supported browsers | Expected behaviour is maintained | Pending | Not Run |
| AC-TC-025 | End-of-day transition | 23:59:59 to 00:00:00 | Clock transitions correctly | Pending | Not Run |
| AC-TC-026 | Clock marker alignment | Inspect numbers or markers | Markers are correctly positioned, if present | Pending | Not Run |
| AC-TC-027 | Repeated reload | Reload several times | Clock initializes without errors | Pending | Not Run |
| AC-TC-028 | System time change | Change system time in test environment | Clock follows defined time source | Pending | Not Run |

Use a controlled test clock or mock date for exact time positions. Do not rely on waiting for real clock transitions.
