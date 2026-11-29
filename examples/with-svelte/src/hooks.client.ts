if (import.meta.env.DEV) {
  const { network } = await import('virtual:msw');
  const { handlers } = await import('./mocks/handlers');

  network.configure({ handlers });
  await network.enable();
}
