import { expect, test } from '../fixtures/test';

test.describe('projects', () => {
  test('PH Payroll, the InvenTree AI Assistant and Helpdesk AI lead the featured grid, followed by the AI office', async ({
    home,
  }) => {
    const cards = home.projects.locator('[data-filter-items] article');
    await expect(cards.nth(0)).toHaveAttribute('id', 'project-ph-payroll');
    await expect(cards.nth(1)).toHaveAttribute('id', 'project-inventree-ai-assistant');
    await expect(cards.nth(2)).toHaveAttribute('id', 'project-helpdesk-ai');
    await expect(cards.nth(3)).toHaveAttribute('id', 'project-ai-office');
  });

  test('the InvenTree AI Assistant card links the demo video on YouTube, the code, the way to try it and the security notes', async ({
    home,
  }) => {
    const card = home.project('inventree-ai-assistant');
    await expect(card.getByRole('link', { name: 'Demo video', exact: true })).toHaveAttribute(
      'href',
      'https://youtu.be/UzOMGbu8o4U',
    );
    await expect(card.getByRole('link', { name: 'Code', exact: true })).toHaveAttribute(
      'href',
      'https://github.com/jumilandelapena/inventree-ai-assistant',
    );
    await expect(card.getByRole('link', { name: 'Try it in five commands' })).toHaveAttribute(
      'href',
      /inventree-ai-assistant#try-it-in-five-commands$/,
    );
    await expect(card.getByRole('link', { name: 'Security notes' })).toHaveAttribute('href', /docs\/security\.md$/);
    await expect(home.projectMeta('inventree-ai-assistant')).toContainText('jumilandelapena/inventree-ai-assistant');
    await expect(card).toContainText('The assistant only suggests, and a person approves.');
    await expect(card).toContainText('1,959 tests run with no API key');
  });

  test('the Helpdesk AI card links the demo video on YouTube, the code and the pull requests', async ({ home }) => {
    const card = home.project('helpdesk-ai');
    await expect(card.getByRole('link', { name: 'Demo video', exact: true })).toHaveAttribute(
      'href',
      'https://youtu.be/ClJ00a5f-14',
    );
    await expect(card.getByRole('link', { name: 'Code', exact: true })).toHaveAttribute(
      'href',
      'https://github.com/jumilandelapena/helpdesk-ai',
    );
    await expect(card.getByRole('link', { name: 'Pull requests on the fork' })).toHaveAttribute(
      'href',
      /jumilandelapena\/django-helpdesk\/pulls$/,
    );
    await expect(home.projectMeta('helpdesk-ai')).toContainText('jumilandelapena/helpdesk-ai');
    await expect(card).toContainText('117 AI tests');
  });

  test('the PH Payroll card is marked "Private repository", with a plain-text title and a demo video link instead of code', async ({
    home,
  }) => {
    const card = home.project('ph-payroll');
    await expect(card.getByRole('heading', { level: 3 })).toHaveText(
      'PH Payroll (payroll system for Philippine companies)',
    );
    await expect(home.projectMeta('ph-payroll')).toHaveText('Private repository');
    await expect(card.getByRole('link')).toHaveCount(1);
    await expect(card.getByRole('link', { name: 'Demo video', exact: true })).toHaveAttribute(
      'href',
      'https://drive.google.com/file/d/1sQizJs0V6q7KtLqdE_zdarypSeCT0EWJ/view?usp=sharing',
    );
    await expect(card.getByRole('link', { name: 'Code', exact: true })).toHaveCount(0);
  });

  test('the PH Payroll card presents a team project, names the role and says why the code is private', async ({
    home,
  }) => {
    const card = home.project('ph-payroll');
    await expect(card).toContainText('A team project; my role was developer.');
    await expect(card.getByText('What the team built', { exact: true })).toBeAttached();
    await expect(card.getByText('What I built', { exact: true })).toHaveCount(0);
    await expect(card).toContainText('The code is proprietary, so the repository is private.');
  });

  test('a card without the team flag keeps the "What I built" heading', async ({ home }) => {
    const card = home.project('anomaly-sentinel');
    await expect(card.getByText('What I built', { exact: true })).toBeAttached();
    await expect(card.getByText('What the team built', { exact: true })).toHaveCount(0);
  });

  test('the AI office card links its public repository, says it is built on Claude Code and is honest about testing', async ({
    home,
  }) => {
    const card = home.project('ai-office');
    await expect(card.getByRole('link', { name: 'Code', exact: true })).toHaveAttribute(
      'href',
      'https://github.com/jumilandelapena/ai-office',
    );
    await expect(home.projectMeta('ai-office')).toContainText('jumilandelapena/ai-office');
    await expect(card).toContainText('Built on Claude Code, and it runs inside Claude Code.');
    await expect(card).toContainText('GitHub Actions runs them on Linux and Windows with Node 20 and 22.');
  });

  test('the anomaly sentinel card links the code, eval results and demo, and states its eval result', async ({
    home,
  }) => {
    const card = home.project('anomaly-sentinel');
    await expect(card.getByRole('link', { name: 'Code' })).toHaveAttribute(
      'href',
      'https://github.com/jumilandelapena/anomaly-sentinel',
    );
    await expect(card.getByRole('link', { name: 'Eval results' })).toHaveAttribute('href', /docs\/eval-results\.md$/);
    await expect(card.getByRole('link', { name: 'Demo GIF' })).toHaveAttribute('href', /docs\/demo\.gif$/);
    await expect(card).toContainText('8/8 incidents detected');
  });

  test('the autofix agent card keeps its code and demo links and key claims', async ({ home }) => {
    const card = home.project('autofix-agent');
    await expect(card.getByRole('link', { name: 'Code' })).toHaveAttribute(
      'href',
      'https://github.com/jumilandelapena/autofix-agent',
    );
    await expect(card.getByRole('link', { name: 'Agent PRs on the demo repo' })).toHaveAttribute(
      'href',
      /demo-inventory-api\/pulls/,
    );
    await expect(card).toContainText('6/6 fixed');
    await expect(card).toContainText('It never merges.');
  });
});
