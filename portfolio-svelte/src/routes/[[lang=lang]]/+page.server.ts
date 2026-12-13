// The CV lists the next role in advance. Only report it as current from March in Sweden.
export function load() {
	const atJsc = Date.now() >= Date.parse('2027-03-01T00:00:00+01:00');
	return { employer: atJsc ? 'JSC IT Partners' : 'Nordic Metal Trade AB' };
}
