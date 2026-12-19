# ANALOG CLOCK - NEGATIVE TEST CASES

| ID | Scenario | Condition | Expected Behaviour | Status |
|---|---|---|---|---|
| AC-NEG-001 | JavaScript disabled | Disable JavaScript | Application handles unavailable script safely | Not Run |
| AC-NEG-002 | Missing clock element | Remove clock element in test copy | No uncontrolled script failure | Not Run |
| AC-NEG-003 | Missing hour hand | Remove hour hand element in test copy | Missing element is handled safely | Not Run |
| AC-NEG-004 | Missing minute hand | Remove minute hand element in test copy | Missing element is handled safely | Not Run |
| AC-NEG-005 | Missing second hand | Remove second hand element in test copy | Missing element is handled safely | Not Run |
| AC-NEG-006 | Invalid date value | Supply invalid date to tested function | Safe handling | Not Run |
| AC-NEG-007 | Invalid angle value | Supply invalid angle | No misleading rotation | Not Run |
| AC-NEG-008 | Missing CSS | Test without stylesheet | Core content remains accessible where possible | Not Run |
| AC-NEG-009 | Missing JavaScript file | Test without script file | No false live-time representation | Not Run |
| AC-NEG-010 | Repeated refresh | Reload repeatedly | Clock initializes correctly | Not Run |
| AC-NEG-011 | Background tab | Suspend tab and return | Clock updates to current time | Not Run |
| AC-NEG-012 | Unsupported browser feature | Restrict required feature in test copy | Graceful handling where required | Not Run |
| AC-NEG-013 | Long-running execution | Keep application open | No progressive failure | Not Run |
| AC-NEG-014 | Rapid resizing | Resize browser repeatedly | Layout remains usable | Not Run |
| AC-NEG-015 | Console errors | Observe normal execution | No unexpected runtime errors | Not Run |

Use a separate test copy to create failure conditions. Do not modify production files.
