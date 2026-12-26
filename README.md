# CloudShieldLab

**97 interactive labs across seven security categories** · [Open the demo](https://cloudshieldlab.com/) · [Review the scenarios](server/lab-definitions.ts)

CloudShieldLab lets learners investigate an alert, choose a response and see how the simulated environment changes. The terminal evaluates commands against scenario logic. Learners can practice without connecting a cloud account.

## Follow one lab through the code

1. Find **Public S3 Bucket Exposure** in the [scenario catalog](server/lab-definitions.ts). Compare the initial state, steps and expected commands.
2. Open the [lab workspace](client/src/pages/lab-workspace.tsx) to see how the learner views the task and submits a command.
3. In the [server routes](server/routes.ts), search for `api.terminal.execute.path` to inspect command matching and feedback.
4. Review the [data model](shared/schema.ts) and [storage layer](server/storage.ts) for progress tracking.

## Lab catalog

| Category | Beginner | Intermediate | Advanced | Challenge | **Total** |
|----------|----------|--------------|----------|-----------|-----------|
| **Storage Security** | 3 labs | 4 labs | 3 labs | 2 labs | **12** |
| **Network Security** | 3 labs | 6 labs | 6 labs | 2 labs | **17** |
| **SOC Operations** | 3 labs | 4 labs | 3 labs | 2 labs | **12** |
| **SOC Engineer** | 4 labs | 4 labs | 4 labs | 1 lab | **13** |
| **Cloud Security Analyst** | 4 labs | 4 labs | 4 labs | 2 labs | **14** |
| **IAM Security** | 5 labs | 5 labs | 5 labs | 1 lab | **16** |
| **Cloud Security Engineer** | 4 labs | 4 labs | 4 labs | 1 lab | **13** |

- **Storage Security** - S3 bucket policies, encryption, versioning, cross-account access
- **Network Security** - Security groups, VPC peering, WAF, Transit Gateway, NACLs
- **SOC Operations** - CloudTrail analysis, GuardDuty alerts, credential compromise, persistence detection
- **SOC Engineer** - SIEM configuration, threat intel, SOAR automation, detection engineering, purple team
- **Cloud Security Analyst** - Asset inventory, compliance assessment, container security, multi-cloud posture
- **IAM Security** - Least privilege, MFA enforcement, access key rotation, cross-account trust, privilege escalation
- **Cloud Security Engineer** - Security Hub, KMS rotation, VPC flow logs, GuardDuty, multi-account architecture, IaC security

## Learning experience

Guided labs provide hints and completion feedback. Challenge labs give the learner an objective to solve independently. The [SOC dashboard](client/src/components/soc-dashboard.tsx) and [resource graph](client/src/components/resource-graph.tsx) provide context for investigations. Learners can review [progress](client/src/pages/progress.tsx), [badges](client/src/pages/badges.tsx) and [certificates](client/src/pages/certificates.tsx).

## Development

The app uses React, TypeScript, Express, PostgreSQL, Drizzle and Replit Auth. Use a Node.js development environment with npm.

```sh
git clone --branch MainWork https://github.com/Amir-Fadelelsaid/CyberCloudSecurityLab.git
cd CyberCloudSecurityLab
npm ci
npm run check
npm run build
```

The check script runs TypeScript. For an interactive session, configure [Replit Auth](server/replit_integrations/auth/replitAuth.ts) and supply `REPL_ID`, `SESSION_SECRET` and `DATABASE_URL` through the environment. Use a dedicated development database. Review the [schema](shared/schema.ts) before running `npm run db:push`, then start the app with `npm run dev`.

### Manual verification

- Open a beginner lab and submit an unrelated command. Confirm the current objective stays open.
- Complete the first step and check that feedback matches the action. Reload and verify saved progress.
- Open a challenge and check that the learner sees the objective without the guided walkthrough.

## Project links

[Hiring manager view source](client/src/pages/hiring-manager.tsx) · [Report an issue](https://github.com/Amir-Fadelelsaid/CyberCloudSecurityLab/issues) · [Amir Fadelelsaid](https://github.com/Amir-Fadelelsaid)

The [package metadata](package.json) lists the MIT license.

## Continuous integration

[Build validation history](https://github.com/Amir-Fadelelsaid/CyberCloudSecurityLab/actions/workflows/build-validation.yml) records clean dependency installation, TypeScript checking and production bundling on Node.js 22. These checks do not deploy the application, connect to the production database, or establish that every lab scenario works. The manual verification steps above remain necessary for runtime behavior.
