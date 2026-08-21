# GitHub MCP tool

## Display name

GitHub support issues

## Description

Use this tool to read and search synthetic workplace support requests in `<DEMO_REPOSITORY_OWNER>/<DEMO_REPOSITORY_NAME>`. During confirmed execution of Triage Support Request, also use it to apply the approved category and priority labels, add the exact approved comment, and assign `dudelis`. Keep investigation read-only and perform mutations only after the skill obtains explicit confirmation.

## Prepared capability check

Before the session, verify that the attached and authenticated GitHub MCP connection can:

- list every open issue in the configured repository, following pagination;
- retrieve a numbered issue with its state, body, labels, and comments;
- search related open issues by symptom, client version, error code, and update context;
- search closed issues and retrieve their resolution comments; and
- update an issue while preserving unrelated labels and applying the approved category and priority labels;
- add an exact approved comment without rewriting it;
- assign `dudelis` and retrieve enough result data to verify the assignment and update; and
- stay within the configured demo repository for every staged test.

The live demonstration attaches the already tested connection. It never enters credentials or repairs authentication on stage.