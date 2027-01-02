# Changelog

All notable changes to this module are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this module uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0]

Requires Companion 5.1 or later. Existing buttons keep working.

### Added

- Hostnames can be used as the address.
- Messages can contain variables.

### Changed

- Moved to the current Companion module API.
- The connection to OpenSong is restored by itself, without having to press a button first.
- Feedbacks use the normal button styles instead of their own color options. Existing colors are kept.

### Fixed

- Messages can contain any character, such as "?" and "#".
- A wrong authentication key is shown in the connection status.

## [1.0.2]

- Last release for Companion 2.
