import { exec } from 'child_process';

const appleScript = `
tell application "Spotify"
  set trackInfo to "{
    \\"name\\": \\"" & name of current track & "\\",
    \\"artist\\": \\"" & artist of current track & "\\",
    \\"album\\": \\"" & album of current track & "\\",
    \\"trackID\\": \\"" & id of current track & "\\",
    \\"duration\\": " & duration of current track & ",
    \\"position\\": " & player pos as string & ",
    \\"state\\": \\"" & player state & "\\",
    \\"artwork\\": \\"" & artwork url of current track & "\\"
  }"
  return trackInfo
end tell
`;

function getCurrentTrack() {
  return new Promise((resolve, reject) => {
    exec(`osascript -e '${appleScript}'`, (error, stdout) => {
      if (error) return reject(error);

      try {
        const normalized = stdout.replace(/(\\d),(\\d+)/g, '$1.$2');
        const track = JSON.parse(normalized);
        resolve(track);
      } catch {
        reject(new Error(`Unable to parse track data: ${stdout}`));
      }
    });
  });
}

export default getCurrentTrack;
