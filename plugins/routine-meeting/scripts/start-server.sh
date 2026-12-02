#!/bin/sh
# Starts the read-only meeting server that ships inside the installed Routine Meeting app.
# The plugin contains no binary of its own. Installing the plugin is the consent for Claude
# to read your meetings (--consented); uninstall or disable it to stop.
for app in "/Applications/Routine Meeting.app" "$HOME/Applications/Routine Meeting.app"; do
  server="$app/Contents/MacOS/MeetingMindMCP"
  if [ -x "$server" ]; then
    exec "$server" --consented
  fi
done
echo "Routine Meeting 1.14 or later was not found in Applications. Get it at https://mathguimaraes.github.io/routine-meeting/" >&2
exit 1
