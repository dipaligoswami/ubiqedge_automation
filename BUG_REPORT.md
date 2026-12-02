# Bug Report --- Solar Monitor IoT

## Test execution summary

-   Environment: GitHub Actions, Linux runner, Chromium, headless
-   Workflow: Playwright Tests, run #7
-   Result: 15 tests executed; 13 passed (including 2 authentication
    setup tests), 2 failed.
-   Execution duration: 48.5 seconds (Playwright).

## BUG-001 --- Acknowledge button enabled for Viewer role

  -----------------------------------------------------------------------
  Field                               Details
  ----------------------------------- -----------------------------------
  Status                              Open --- confirmed UI defect

  Severity                            High (proposed)

  Module                              Alerts Management / RBAC

  Test reference                      `tests/acknowledge.spec.ts` ---
                                      Verify Viewer cannot acknowledge
                                      alerts

  Reproducibility                     3/3 attempts in CI

  Alert                               Dust Storm Warning (ID: 5)
  -----------------------------------------------------------------------

### Steps to reproduce

1.  Sign in using the seeded Viewer account.
2.  Navigate to `/Alerts`.
3.  Locate the active alert titled Dust Storm Warning.
4.  Inspect the Acknowledge button.

### Expected behaviour

The Viewer role is read-only. The Acknowledge button should be hidden or
disabled, and the Viewer should not be able to modify alert state.

### Observed behaviour

The Acknowledge button is enabled for Dust Storm Warning. Playwright's
`toBeDisabled()` assertion fails with
`Expected: disabled; Received: enabled` on all three attempts.

### Evidence

-   CI run #7: `tests/acknowledge.spec.ts:33:45`.
-   Screenshot:
    `test-results/acknowledge-Verify-Viewer-cannot-acknowledge-alerts-chromium/test-failed-1.png`
-   Trace:
    `test-results/acknowledge-Verify-Viewer-cannot-acknowledge-alerts-chromium/trace.zip`

### Impact and recommendation

A read-only user is presented with an operational action that should be
restricted. Enforce role restrictions in the UI and verify server-side
authorization independently. Successful unauthorized acknowledgement has
not been established by this test.

## Additional test failure --- Alert severity filter (under investigation)

  -----------------------------------------------------------------------
  Field                               Details
  ----------------------------------- -----------------------------------
  Status                              Unconfirmed; requires investigation

  Test reference                      `tests/alerts.spec.ts` --- Verify
                                      alert severity filter

  Reproducibility                     3/3 attempts in CI

  Expected                            Selecting Critical displays
                                      matching active alerts when such
                                      data exists.

  Observed                            No elements matched
                                      `#active-alerts-list .badge`;
                                      visibility assertion timed out
                                      after 5000 ms.
  -----------------------------------------------------------------------

The preceding ActionTaker test modifies alert state. Missing matching
data, an incorrect locator, or a filtering defect are possible causes.
Re-run with controlled seed data and inspect the filtered results before
classifying this as a product defect.

Evidence:
`test-results/alerts-Verify-alert-severity-filter-chromium/trace.zip`
and `test-failed-1.png` in the same directory.

## Conclusion

One UI authorization defect is confirmed. One additional automated test
failure remains under investigation. CI run #7 exited with code 1.
Evidence paths refer to the CI-generated artifacts; screenshots and
traces are not embedded in this document.
