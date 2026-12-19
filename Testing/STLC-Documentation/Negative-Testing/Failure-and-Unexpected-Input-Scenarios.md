# ANALOG CLOCK - FAILURE AND UNEXPECTED INPUT SCENARIOS

## A. Application Failure Scenarios

| ID | Failure Scenario | Expected Behaviour | Status |
|---|---|---|---|
| AC-FL-001 | JavaScript fails to load | No misleading live clock is displayed | Not Run |
| AC-FL-002 | Clock face element is missing | Error is handled safely | Not Run |
| AC-FL-003 | Hour hand element is missing | Remaining functionality is handled safely | Not Run |
| AC-FL-004 | Minute hand element is missing | Missing element does not cause uncontrolled failure | Not Run |
| AC-FL-005 | Second hand element is missing | Missing element does not cause uncontrolled failure | Not Run |
| AC-FL-006 | Time update function fails | Failure is diagnosable | Not Run |
| AC-FL-007 | Browser tab is suspended | Clock corrects its display on return | Not Run |
| AC-FL-008 | System time changes | Clock follows defined time source | Not Run |
| AC-FL-009 | CSS fails to load | Application content remains accessible where possible | Not Run |
| AC-FL-010 | Rotation style is not applied | Hand movement failure is identifiable | Not Run |
| AC-FL-011 | Browser does not support required feature | Graceful handling where required | Not Run |
| AC-FL-012 | Application runs for a long duration | Clock continues operating | Not Run |
| AC-FL-013 | Browser window is resized repeatedly | Clock remains stable | Not Run |
| AC-FL-014 | Application is opened in multiple tabs | Each tab represents current time | Not Run |
| AC-FL-015 | Unexpected runtime exception | Error does not create misleading output | Not Run |

## B. Unexpected Input Scenarios

| ID | Input / Condition | Expected Behaviour | Status |
|---|---|---|---|
| AC-IN-001 | Invalid date object | Safe handling | Not Run |
| AC-IN-002 | Null date value | Safe handling | Not Run |
| AC-IN-003 | Undefined time value | Safe handling | Not Run |
| AC-IN-004 | Invalid hour value | Angle calculation rejects or handles it | Not Run |
| AC-IN-005 | Invalid minute value | Angle calculation rejects or handles it | Not Run |
| AC-IN-006 | Invalid second value | Angle calculation rejects or handles it | Not Run |
| AC-IN-007 | Negative time value | No misleading hand position | Not Run |
| AC-IN-008 | Very large numeric value | Safe handling | Not Run |
| AC-IN-009 | String instead of date | Safe handling | Not Run |
| AC-IN-010 | Empty time value | Safe handling | Not Run |
| AC-IN-011 | Invalid rotation angle | No uncontrolled visual behaviour | Not Run |
| AC-IN-012 | Missing configuration | Defined default behaviour is used | Not Run |
| AC-IN-013 | Invalid CSS rotation value | Application does not show misleading time | Not Run |
| AC-IN-014 | Unexpected locale or timezone | Clock follows its defined time source | Not Run |
| AC-IN-015 | Malformed test data | No application crash | Not Run |

These are proposed test conditions. Execute only those that apply to the actual implementation.
