export const sdkPackages = [
  { id: 'node', name: 'Node.js', provider: 'npm', frameworks: 'Express · Fastify · Hono', url: 'https://www.npmjs.com/package/apikee', command: 'npm install apikee', versionBadge: 'https://img.shields.io/npm/v/apikee', statsBadge: 'https://img.shields.io/npm/dm/apikee', statsLabel: 'npm downloads per month' },
  { id: 'python', name: 'Python', provider: 'PyPI', frameworks: 'FastAPI · Flask · ASGI', url: 'https://pypi.org/project/apikee/', command: 'pip install apikee', versionBadge: 'https://img.shields.io/pypi/v/apikee' },
  { id: 'java', name: 'Java', provider: 'Maven Central', frameworks: 'Spring Boot', url: 'https://central.sonatype.com/artifact/dev.apikee/apikee-spring', command: 'dev.apikee:apikee-spring', versionBadge: 'https://img.shields.io/maven-central/v/dev.apikee/apikee-spring' },
  { id: 'dotnet', name: '.NET', provider: 'NuGet', frameworks: 'ASP.NET Core', url: 'https://www.nuget.org/packages/Apikee/', command: 'dotnet add package Apikee', versionBadge: 'https://img.shields.io/nuget/v/Apikee', statsBadge: 'https://img.shields.io/nuget/dt/Apikee', statsLabel: 'NuGet total downloads' },
];

export const dockerHubUrl = 'https://hub.docker.com/r/usmhic/apikee';
export const ghcrUrl = 'https://github.com/apikee-dev/apikee/pkgs/container/apikee';
export const dashboardImageUrl = 'https://github.com/apikee-dev/platform/pkgs/container/apikee-web';
export const appReleasesUrl = 'https://github.com/apikee-dev/platform/releases';
