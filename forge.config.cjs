module.exports = {
  packagerConfig: {
    asar: true,
    icon: 'assets/app-icon',
    executableName: 'WorldFootballManager2027',
    overwrite: true
  },
  rebuildConfig: {},
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        name: 'world_football_manager_2027',
        setupExe: 'WorldFootballManager2027-Setup.exe',
        setupIcon: 'assets/app-icon.ico',
        authors: 'World Football Manager 2027',
        description: 'World Football Manager 2027'
      }
    },
    {
      name: '@electron-forge/maker-zip',
      platforms: ['win32']
    }
  ]
};
