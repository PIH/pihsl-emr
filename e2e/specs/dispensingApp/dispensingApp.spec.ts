import { AppDashboardPage } from '@pih/pihemr-e2e';
import { expect, test } from '../../core/test';

// Port of MedicationDispensingTest.shouldLaunchDispensingApp (Selenium): the administrator opens "Dispense Medication" from the home page, and the
// Dispensing app (an O3 page, /spa/dispensing) lists the active prescriptions in a table with these columns. The Selenium test did nothing else (its
// clicks on the tabs and filters were commented out as flaky), and the HFE dispensing forms are covered by specs/dispensing.
const MEDICATION_DISPENSING_APP = 'medicationDispensing.app';
const COLUMNS = ['Created', 'Patient name', 'Prescriber', 'Location', 'Drugs', 'Last dispenser', 'Status'];

test.describe('dispensing app', () => {
  test('opens from the home page and lists the active prescriptions with their columns @smoke', async ({ page }) => {
    const dashboard = new AppDashboardPage(page);
    await dashboard.goto();
    await dashboard.open(MEDICATION_DISPENSING_APP);
    await expect(page).toHaveURL(/\/spa\/dispensing/);

    // The app opens on its Search tab
    await expect(page.getByRole('tab', { name: 'All prescriptions' })).toBeVisible();
    await page.getByRole('tab', { name: 'Active prescriptions' }).click();
    for (const column of COLUMNS) {
      await expect(page.getByRole('columnheader', { name: column, exact: true })).toBeVisible();
    }
  });
});
