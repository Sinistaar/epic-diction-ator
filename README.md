# Epic Diction-ator

Transform your everyday text into grandiose epic verse in the style of Homer and Vergil! This web application uses AI to rewrite modern prose into classical epic diction with elevated vocabulary, extended similes, and blank verse format.

![Epic Diction-ator Screenshot](https://via.placeholder.com/800x400/F59E0B/FFFFFF?text=Epic+Diction-ator)

## Features

- ✨ **Epic Transformation**: Convert modern text into classical epic poetry style
- 🏛️ **Classical Styling**: Beautiful parchment-like design evoking ancient manuscripts
- ⚡ **Real-time Processing**: Powered by OpenAI's GPT-4 for high-quality transformations
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🎭 **Epic Elements**: Includes formal vocabulary, extended similes, and iambic pentameter

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **AI Integration**: OpenAI API (GPT-4)
- **Deployment**: Optimized for Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- An OpenAI API key (get one at [OpenAI Platform](https://platform.openai.com/api-keys))

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd epic-diction-ator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example environment file
   cp .env.example .env.local
   ```
   
   Then edit `.env.local` and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=your_actual_openai_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## Usage

1. **Enter your text** in the "Your Mortal Words" textarea
2. **Click "Transform to Epic Verse"** to invoke the AI transformation
3. **View the results** in the "Epic Verse Divine" section
4. **Copy and share** your epic transformations!

### Example Transformation

**Input:**
```
I went to the store to buy groceries.
```

**Epic Output:**
```
Forth did I venture to the merchant's hall,
Where goods from distant lands in plenty dwell,
To seek provisions for my household's need,
As heroes once sought treasures of renown.
Through aisles that stretch like paths to distant shores,
I wandered, gathering sustenance divine...
```

## API Documentation

### POST `/api/epic`

Transform text into epic diction.

**Request Body:**
```json
{
  "text": "Your text to transform"
}
```

**Response:**
```json
{
  "epic": "Your text transformed into epic verse"
}
```

**Error Response:**
```json
{
  "error": "Error description"
}
```

## Project Structure

```
epic-diction-ator/
├── app/
│   ├── api/
│   │   └── epic/
│   │       └── route.ts          # OpenAI API integration
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main application page
├── .env.example                  # Environment variables template
├── .env.local                    # Your actual environment variables
├── next.config.js                # Next.js configuration
├── package.json                  # Dependencies and scripts
├── tailwind.config.ts            # TailwindCSS configuration
└── README.md                     # This file
```

## Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**

2. **Connect to Vercel**
   - Go to [Vercel](https://vercel.com)
   - Import your repository
   - Vercel will auto-detect Next.js settings

3. **Add environment variables**
   - In your Vercel dashboard, go to your project settings
   - Add `OPENAI_API_KEY` with your API key value

4. **Deploy**
   - Vercel will automatically deploy your application
   - Your app will be available at `https://your-app-name.vercel.app`

### Alternative Deployment Options

The application can also be deployed to:
- **Netlify**: Use the `@netlify/plugin-nextjs` plugin
- **Railway**: Connect your GitHub repo and add environment variables
- **Digital Ocean App Platform**: Deploy directly from GitHub
- **Self-hosted**: Use `npm run build` and serve the `.next` folder

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Customization

#### Modifying the AI Prompt

Edit the prompt in `app/api/epic/route.ts` to change how the AI transforms text:

```typescript
const prompt = `Your custom transformation instructions here...`;
```

#### Styling Changes

Modify `app/page.tsx` and use TailwindCSS classes to customize the appearance.

#### Adding Features

Consider adding:
- Save/share functionality
- Multiple transformation styles (Shakespearean, Biblical, etc.)
- Text-to-speech for epic recitation
- User accounts and history

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by the epic poetry of Homer and Vergil
- Built with the powerful OpenAI GPT-4 API
- Styled with the beautiful TailwindCSS framework
- Created with Next.js for optimal performance

---

*"Sing, O Muse, of code that transforms the mundane into the magnificent!"*