# ANALOG CLOCK - BOUNDARY VALUE TEST CASES

| ID | Boundary | Input / Condition | Expected Result | Status |
|---|---|---|---|---|
| AC-BV-001 | Start of day | 00:00:00 | All hands show midnight position | Not Run |
| AC-BV-002 | Before noon | 11:59:59 | Hands represent correct time | Not Run |
| AC-BV-003 | Noon transition | 12:00:00 | Hour hand reaches 12 | Not Run |
| AC-BV-004 | Last second of day | 23:59:59 | Hands represent correct time | Not Run |
| AC-BV-005 | Day rollover | 23:59:59 to 00:00:00 | Clock transitions correctly | Not Run |
| AC-BV-006 | Hour transition | 02:59:59 to 03:00:00 | Hour hand moves correctly | Not Run |
| AC-BV-007 | Minute transition | 10:14:59 to 10:15:00 | Minute hand advances correctly | Not Run |
| AC-BV-008 | Second transition | 10:00:59 to 10:01:00 | Second hand completes rotation | Not Run |
| AC-BV-009 | Full second rotation | 59 seconds to 00 seconds | Hand completes one cycle | Not Run |
| AC-BV-010 | Full minute rotation | 59 minutes to next hour | Minute hand completes one cycle | Not Run |
| AC-BV-011 | Full hour rotation | 11:59 to 12:00 | Hour hand advances correctly | Not Run |
| AC-BV-012 | Quarter-hour position | 03:15:00 | Minute hand points to 3 | Not Run |
| AC-BV-013 | Half-hour position | 06:30:00 | Minute hand points to 6 | Not Run |
| AC-BV-014 | Three-quarter-hour position | 09:45:00 | Minute hand points to 9 | Not Run |
| AC-BV-015 | Clock centre pivot | Rotation at each tested position | Hands rotate around correct centre | Not Run |
| AC-BV-016 | 12 o'clock alignment | 12:00:00 | Hands align with 12 position | Not Run |
| AC-BV-017 | 3 o'clock alignment | 03:00:00 | Hour hand aligns with 3 | Not Run |
| AC-BV-018 | 6 o'clock alignment | 06:00:00 | Hour hand aligns with 6 | Not Run |
| AC-BV-019 | 9 o'clock alignment | 09:00:00 | Hour hand aligns with 9 | Not Run |
| AC-BV-020 | Near full rotation | 11:59:59 | Hands approach correct final positions | Not Run |

Use controlled date and time values to test exact positions.
