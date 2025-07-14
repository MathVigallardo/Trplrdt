# DJ Setlist Planner 🎧

A modern, intuitive interface for DJ setlist planning that helps create the perfect flow for your sets. Built with React, TypeScript, and Tailwind CSS.

![DJ Setlist Planner](https://via.placeholder.com/800x400/1e1e1e/ffffff?text=DJ+Setlist+Planner)

## ✨ Features

### 🎵 Song Management
- **Multi-source support**: Import from Spotify, SoundCloud, or upload local files
- **Rich metadata**: Display BPM, key, duration, and artwork for each track
- **Smart organization**: Filter and sort by various criteria
- **Visual indicators**: Color-coded source identification

### 🎯 Setlist Builder
- **Drag & drop interface**: Intuitive song reordering
- **Flow connections**: Create multiple possible paths between songs
- **Scenario planning**: Define alternative routes through your set
- **Visual feedback**: Real-time duration calculation and flow indicators

### 🔌 Platform Integrations
- **Spotify Integration**: Search and import tracks (OAuth ready)
- **SoundCloud Integration**: Access tracks and mixes (OAuth ready)
- **Local File Support**: Upload MP3, WAV, FLAC, AAC, OGG, M4A files
- **Metadata extraction**: Automatic BPM and key detection (demo mode)

### 🎨 Modern UI/UX
- **Dark theme**: DJ-friendly interface
- **Responsive design**: Works on desktop, tablet, and mobile
- **Smooth animations**: Polished user experience
- **Accessibility**: WCAG compliant interface

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dj-setlist-planner
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📖 Usage Guide

### 1. Song Library
- View all your imported songs with metadata
- See statistics by source (Spotify, SoundCloud, Local)
- Quick actions to add songs or create setlists

### 2. Upload Local Files
- Drag & drop audio files or click to browse
- Supports multiple file formats
- Automatic metadata extraction
- Real-time processing feedback

### 3. Connect Platforms
- **Spotify**: Connect your account to search and import tracks
- **SoundCloud**: Access your liked tracks and playlists
- **Search functionality**: Find specific tracks across platforms

### 4. Setlist Builder
- **Add songs**: Click "Add" on any song to include in setlist
- **Reorder**: Drag and drop songs to change the order
- **Connect songs**: Use "Connect Songs" mode to create flow paths
- **Multiple scenarios**: Define alternative transitions between tracks
- **Save setlists**: Export your created setlists

### 5. Advanced Features
- **BPM matching**: Visual indicators for harmonic mixing
- **Key compatibility**: Musical key information for smooth transitions
- **Duration planning**: Real-time set duration calculation
- **Connection mode**: Create branching paths through your setlist

## 🛠️ Technical Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom components
- **Drag & Drop**: @hello-pangea/dnd (react-beautiful-dnd successor)
- **File Upload**: react-dropzone
- **Icons**: Lucide React
- **State Management**: React hooks and context
- **Build Tool**: Create React App

## 🔧 Development

### Project Structure
```
src/
├── components/           # React components
│   ├── SongCard.tsx     # Individual song display
│   ├── SetlistBuilder.tsx # Main setlist creation interface
│   ├── FileUpload.tsx   # Local file upload component
│   └── APIIntegration.tsx # Platform connection component
├── types/               # TypeScript interfaces
├── data/               # Sample data and helpers
└── App.tsx             # Main application component
```

### Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run test suite
- `npm run eject` - Eject from Create React App

### Environment Variables
Create a `.env.local` file for API keys:
```
REACT_APP_SPOTIFY_CLIENT_ID=your_spotify_client_id
REACT_APP_SOUNDCLOUD_CLIENT_ID=your_soundcloud_client_id
```

## 🎯 Production Implementation Notes

### API Integrations
For production deployment, you'll need to:

1. **Spotify Web API**
   - Register your app at [Spotify Developer Portal](https://developer.spotify.com/)
   - Implement OAuth 2.0 authentication flow
   - Replace mock data with real API calls

2. **SoundCloud API**
   - Register at [SoundCloud Developers](https://developers.soundcloud.com/)
   - Implement OAuth authentication
   - Handle API rate limiting

3. **Audio Analysis**
   - Integrate with libraries like `essentia.js` or `librosa` for BPM/key detection
   - Consider using services like Spotify's Audio Features API
   - Implement server-side processing for local files

### Deployment
The application can be deployed to:
- **Netlify**: Drag & drop deployment
- **Vercel**: Git-based deployment
- **AWS S3 + CloudFront**: Static hosting
- **GitHub Pages**: Free hosting option

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Lucide** for the beautiful icon set
- **hello-pangea/dnd** for drag and drop functionality
- **DJ Community** for inspiration and feedback

## 🐛 Known Issues

- BPM and key detection are simulated in demo mode
- Spotify/SoundCloud integrations require OAuth implementation
- File upload metadata extraction is basic (HTML5 Audio API only)

## 🔮 Future Enhancements

- [ ] Real-time collaboration on setlists
- [ ] Advanced audio analysis and recommendations
- [ ] Cloud sync and backup
- [ ] Mobile app companion
- [ ] Integration with DJ software (Serato, Rekordbox)
- [ ] AI-powered song recommendations
- [ ] Live set recording and analysis

---

**Built with ❤️ for the DJ community**
