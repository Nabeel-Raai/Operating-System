const settingsData = [
  { title: 'System', description: 'Display, sound, notifications, and power.', settings: [
    { title: 'Display', description: 'Brightness and screen appearance' }, { title: 'Brightness', description: 'Adjust screen brightness' },
    { title: 'Sound', description: 'Output, input, and volume settings' }, { title: 'Volume', description: 'Adjust system volume' },
    { title: 'Notifications', description: 'Choose whether apps can send notifications' }, { title: 'Power & battery', description: 'Battery saver and power usage' },
    { title: 'Battery saver', description: 'Save power when your device is running low' }, { title: 'Storage', description: 'Manage storage on this device' },
  ]},
  { title: 'Bluetooth & devices', description: 'Connect and manage devices for this computer.', settings: [
    { title: 'Bluetooth', description: 'Allow this device to discover Bluetooth accessories' }, { title: 'Devices', description: 'Manage connected keyboards, mice, and displays' },
    { title: 'Printers & scanners', description: 'Add and manage printers and scanners' }, { title: 'Phone Link', description: 'Connect your phone to this computer' },
  ]},
  { title: 'Network & internet', description: 'View connections and manage network settings.', settings: [
    { title: 'WiFi', description: 'Turn wireless networking on or off' }, { title: 'Airplane mode', description: 'Disable wireless connections' },
    { title: 'Ethernet', description: 'Manage wired network connections' }, { title: 'VPN', description: 'Add or connect to a VPN' }, { title: 'Proxy', description: 'Configure proxy settings' },
  ]},
  { title: 'Personalization', description: 'Change how your desktop and Windows look.', settings: [
    { title: 'Colors', description: 'Choose an accent color for controls' }, { title: 'Theme', description: 'Choose light, dark, or system appearance' },
    { title: 'Background', description: 'Choose a desktop wallpaper below' }, { title: 'Lock screen', description: 'Personalize your lock screen' },
    { title: 'Fonts', description: 'Manage fonts installed on this device' },
  ]},
  { title: 'Apps', description: 'Manage apps installed on this computer.', settings: [
    { title: 'Installed apps', description: 'View or uninstall apps' }, { title: 'Default apps', description: 'Choose apps for file types and links' },
    { title: 'Startup apps', description: 'Choose apps that can start with Windows' }, { title: 'Optional features', description: 'Manage extra system features' },
  ]},
  { title: 'Accounts', description: 'Manage your account and sign-in options.', settings: [
    { title: 'Your info', description: 'View your account information' }, { title: 'Sign-in options', description: 'Manage password and sign-in methods' },
    { title: 'Other users', description: 'Manage accounts on this device' }, { title: 'Sync settings', description: 'Choose what to sync across devices' },
  ]},
  { title: 'Time & language', description: 'Set your clock, language, and typing preferences.', settings: [
    { title: 'Date & time', description: 'Choose the time display format' }, { title: 'Language & region', description: 'Choose your preferred language' },
    { title: 'Typing', description: 'Manage keyboard and typing options' }, { title: 'Speech', description: 'Configure speech recognition' },
  ]},
  { title: 'Gaming', description: 'Configure game recording and performance.', settings: [
    { title: 'Game Mode', description: 'Tune this device for gaming' }, { title: 'Game Bar', description: 'Set Game Bar shortcuts and controls' },
    { title: 'Captures', description: 'Choose where and how game clips are saved' },
  ]},
  { title: 'Accessibility', description: 'Make this device easier to see and use.', settings: [
    { title: 'Text size', description: 'Adjust the interface text size' }, { title: 'Animations', description: 'Show or reduce interface animations' },
    { title: 'Transparency', description: 'Use transparent visual effects' }, { title: 'Narrator', description: 'Screen reader and spoken feedback' },
    { title: 'Contrast themes', description: 'Improve contrast across the interface' },
  ]},
  { title: 'Privacy & security', description: 'Manage security and app permissions.', settings: [
    { title: 'Location', description: 'Allow apps to use device location' }, { title: 'Camera', description: 'Allow apps to use the camera' },
    { title: 'Microphone', description: 'Allow apps to use the microphone' }, { title: 'Clipboard', description: 'Allow clipboard history on this device' },
    { title: 'Windows Security', description: 'Review device protection' }, { title: 'Activity history', description: 'Manage activity stored on this device' },
  ]},
  { title: 'Windows Update', description: 'Keep Windows up to date and review updates.', settings: [
    { title: 'Check for updates', description: 'Look for the latest system updates' }, { title: 'Automatic updates', description: 'Get updates automatically' },
    { title: 'Update history', description: 'Review updates installed on this device' }, { title: 'Advanced options', description: 'Manage update preferences' },
  ]},
]

export default settingsData
