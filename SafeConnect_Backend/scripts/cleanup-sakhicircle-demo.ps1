# Local-only cleanup script for SakhiCircle demo accounts & content.
# Deletes ONLY @demo.safeconnect.local user accounts and their associated community content.
# Existing real user accounts and real content are untouched.

$propsPath = Join-Path $PSScriptRoot "..\src\main\resources\application.properties"
$props = @{}
Get-Content $propsPath | ForEach-Object {
    if ($_ -match "^([^#=]+)=(.*)$") {
        $props[$matches[1].Trim()] = $matches[2].Trim()
    }
}

$dbUser = $props["spring.datasource.username"]
$dbPass = $props["spring.datasource.password"]
$dbHost = "127.0.0.1"
$dbPort = "3308"
$dbName = "safeconnect_db"

$sql = @"
DELETE FROM community_reports
WHERE reporter_id IN (SELECT id FROM users WHERE email LIKE '%.demo@safeconnect.local')
   OR target_author_id IN (SELECT id FROM users WHERE email LIKE '%.demo@safeconnect.local');

DELETE FROM community_saved_posts
WHERE user_id IN (SELECT id FROM users WHERE email LIKE '%.demo@safeconnect.local')
   OR message_id IN (
       SELECT cm.id FROM community_messages cm
       JOIN users u ON cm.author_id = u.id
       WHERE u.email LIKE '%.demo@safeconnect.local'
   );

DELETE FROM community_likes
WHERE user_id IN (SELECT id FROM users WHERE email LIKE '%.demo@safeconnect.local')
   OR message_id IN (
       SELECT cm.id FROM community_messages cm
       JOIN users u ON cm.author_id = u.id
       WHERE u.email LIKE '%.demo@safeconnect.local'
   );

DELETE FROM community_comments
WHERE parent_comment_id IS NOT NULL
  AND (
      author_id IN (SELECT id FROM users WHERE email LIKE '%.demo@safeconnect.local')
      OR message_id IN (
          SELECT cm.id FROM community_messages cm
          JOIN users u ON cm.author_id = u.id
          WHERE u.email LIKE '%.demo@safeconnect.local'
      )
  );

DELETE FROM community_comments
WHERE author_id IN (SELECT id FROM users WHERE email LIKE '%.demo@safeconnect.local')
   OR message_id IN (
       SELECT cm.id FROM community_messages cm
       JOIN users u ON cm.author_id = u.id
       WHERE u.email LIKE '%.demo@safeconnect.local'
   );

DELETE FROM community_messages
WHERE author_id IN (SELECT id FROM users WHERE email LIKE '%.demo@safeconnect.local');

DELETE FROM users
WHERE email LIKE '%.demo@safeconnect.local';
"@

& mysql -h $dbHost -P $dbPort -u $dbUser "-p$dbPass" $dbName -e $sql 2>&1 | Where-Object { $_ -notmatch "Using a password" }
Write-Output "SakhiCircle demo accounts and sample community data removed cleanly."
