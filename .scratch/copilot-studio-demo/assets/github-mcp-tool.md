# GitHub MCP tool

## Display name

GitHub support issues

## Description

Use this tool to read and search synthetic workplace support requests in `<DEMO_REPOSITORY_OWNER>/<DEMO_REPOSITORY_NAME>`. Use it when the user asks to list open or closed support issues, inspect a numbered issue, or find related current and historical cases. Retrieve issue state, title, body, labels, and comments as evidence. Do not use this tool to apply triage changes; external updates belong to the Apply approved support triage workflow after explicit user confirmation.

## Prepared capability check

Before the session, verify that the attached and authenticated GitHub MCP connection can:

- list every open issue in the configured repository, following pagination;
- retrieve a numbered issue with its state, body, labels, and comments;
- search related open issues by symptom, client version, error code, and update context;
- search closed issues and retrieve their resolution comments; and
- stay within the configured demo repository for every staged test.

The live demonstration attaches the already tested connection. It never enters credentials or repairs authentication on stage.