import content from '../src/lib/content/site.json' with { type: 'json' };
import { releaseIssues } from '../src/lib/content/readiness.js';
const issues = releaseIssues(content);
if (issues.length) {
	console.error('Release preparation is incomplete:');
	for (const issue of issues) console.error(`- ${issue}`);
	process.exitCode = 1;
} else {
	console.log(
		'Content configuration is ready. Complete the target-host preview and rollback checks in docs/release-readiness.md before deployment.'
	);
}
