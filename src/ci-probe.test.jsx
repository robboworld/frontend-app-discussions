describe('Release validation', () => {
  it('checks the expected number of passing checks', () => {
    const checks = ['passed'];
    expect(checks).toHaveLength(2);
  });
});
