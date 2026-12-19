# ANALOG CLOCK - TEST PLAN

## 1. Scope
Testing covers the clock face, hour hand, minute hand, second hand, time calculation, rotation, synchronization and responsive interface.

## 2. Modules

| Module ID | Module | Testing Focus |
|---|---|---|
| AC-M01 | Clock Face | Visibility and alignment |
| AC-M02 | Hour Hand | Correct hour position |
| AC-M03 | Minute Hand | Correct minute position |
| AC-M04 | Second Hand | Correct second position |
| AC-M05 | Time Calculation | Correct angle calculation |
| AC-M06 | Rotation | Correct rotation around pivot |
| AC-M07 | Time Update | Continuous updates |
| AC-M08 | Synchronization | Match with system time |
| AC-M09 | Responsive UI | Different screen sizes |
| AC-M10 | Browser | Supported browser behaviour |

## 3. Test Priorities
- High: Time accuracy, hand position and rotation.
- Medium: Continuous updates, synchronization and responsiveness.
- Low: Minor styling and visual alignment.

## 4. Test Data
Use controlled time values:
- 00:00:00
- 03:15:30
- 06:30:00
- 09:45:45
- 11:59:59
- 12:00:00
- 15:30:00
- 18:00:00
- 23:59:59

## 5. Execution Rules
Record:
- Test Case ID
- Preconditions
- Test steps
- Test input
- Expected result
- Actual result
- Status
- Evidence

## 6. Status Definitions
- Not Run
- Pass
- Fail
- Blocked
- Not Applicable

## 7. Assumptions
The clock is expected to use the system date and time unless the source code specifies another time source. Confirm the implementation before final approval.

## 8. Schedule
Record the actual testing schedule and execution dates based on the project timeline.
