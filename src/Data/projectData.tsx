export const projects = [
  {
    id: 1,
    name: "CyberSecWatch",
    tagline: "Real-Time Threat Detection & Network Monitoring System",
    emoji: "🧩",
    duration: "Jan 2025 – Apr 2025",
    domain: "Cybersecurity | Network Monitoring",
    techStack: [
      "Python",
      "Flask",
      "SQLite",
      "Power BI",
      "psutil",
      "VirusTotal API",
      "AbuseIPDB",
      "Shodan API",
      "SMTP"
    ],
    overview: "CyberSecWatch is a comprehensive real-time cybersecurity framework that identifies, classifies, and mitigates system and network threats. The platform integrates multiple Threat Intelligence APIs for IP and domain verification, automates email alerts for high-risk threats, and logs all activity in an SQLite database for later visualization in Power BI.",
    features: [
      "Real-time network and process monitoring using psutil",
      "AI-assisted threat classification and severity analysis",
      "Automated mitigation (process termination, isolation)",
      "Visual dashboards and analytics in Power BI",
      "Background execution via Windows Task Scheduler and .bat automation script"
    ],
    impact: "Delivered a scalable and automated system that minimizes manual monitoring, providing enterprises and users with proactive security visibility and data-driven defense insights.",
    github: "https://github.com/Adhi290328/CyberSecWatch",
    demo: "#",
    color: "from-red-500 to-orange-500",
    demoCode: `# Sample Python code from Threat Detection Module
import psutil, requests, sqlite3

def check_ip(ip):
    response = requests.get(
        f"https://api.abuseipdb.com/api/v2/check?ipAddress={ip}"
    )
    return response.status_code == 200

def monitor_processes():
    suspicious = []
    for proc in psutil.process_iter(['pid', 'name', 'connections']):
        for conn in proc.info.get('connections', []):
            if conn.raddr:
                ip = conn.raddr.ip
                if check_ip(ip):
                    suspicious.append((proc.info['name'], ip))
    return suspicious

if __name__ == "__main__":
    threats = monitor_processes()
    if threats:
        print("⚠️ Threats detected:")
        for name, ip in threats:
            print(f"Process: {name} | IP: {ip}")
    else:
        print("✅ System is secure.")`
  },
  {
    id: 2,
    name: "Krishi Saathi",
    tagline: "Smart Farming Assistant App",
    emoji: "🌱",
    duration: "Aug 2024 – Oct 2024",
    domain: "Agriculture | Smart Farming | Mobile Development",
    techStack: [
      "Flutter",
      "Dart",
      "Firebase",
      "REST APIs"
    ],
    overview: "Krishi Saathi is a farmer-centric mobile app designed to make agriculture smarter and more data-driven. Built using Flutter, it provides comprehensive crop insights, seasonal recommendations, and weather-based suggestions to enhance productivity and sustainability.",
    features: [
      "Detailed crop database with growth conditions and pest management",
      "Real-time weather and soil insights integrated via API",
      "AI-based crop recommendation system based on region and season",
      "Community section for knowledge sharing among farmers"
    ],
    impact: "Enabled farmers to make informed decisions using digital insights, improving yield efficiency and promoting sustainable farming practices.",
    github: "https://github.com/Adhi290328/krishi-saathi",
    demo: "#",
    color: "from-green-500 to-emerald-500",
    demoCode: `// Sample Flutter code from Crop Recommendation Module
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

class CropRecommendation extends StatefulWidget {
  @override
  _CropRecommendationState createState() => _CropRecommendationState();
}

class _CropRecommendationState extends State<CropRecommendation> {
  String? selectedSeason;
  String? recommendedCrop;

  Future<void> fetchRecommendation(String season) async {
    final response = await http.get(
      Uri.parse('https://api.example.com/recommend?season=$season')
    );
    
    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      setState(() {
        recommendedCrop = data['crop'];
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Crop Recommendation')),
      body: Center(
        child: Column(
          children: [
            DropdownButton<String>(
              value: selectedSeason,
              items: ['Kharif', 'Rabi', 'Zaid']
                  .map((s) => DropdownMenuItem(value: s, child: Text(s)))
                  .toList(),
              onChanged: (season) {
                setState(() => selectedSeason = season);
                fetchRecommendation(season!);
              },
            ),
            if (recommendedCrop != null)
              Text('Recommended: $recommendedCrop'),
          ],
        ),
      ),
    );
  }
}`
  },
  {
    id: 3,
    name: "TuneSpot",
    tagline: "Music Streaming Platform",
    emoji: "🎵",
    duration: "2025",
    domain: "Mobile Development | Cloud Architecture | Audio Systems",
    techStack: [
      "Kotlin",
      "Jetpack Compose",
      "MVVM",
      "Supabase",
      "PostgreSQL",
      "Redis",
      "ExoPlayer"
    ],
    overview: "TuneSpot is a modern Android music streaming application inspired by Spotify. It implements background audio playback, offline music downloads, search, playlists, favorites, and secure authentication with a scalable Supabase backend.",
    features: [
      "Background audio playback with MediaSession integration",
      "Offline music downloads using WorkManager",
      "Smart caching with predictive prefetching",
      "Playlist creation and favorites management",
      "Dynamic theming and responsive UI",
      "Secure authentication and cloud storage with Supabase"
    ],
    impact: "Optimized streaming performance through intelligent caching, predictive prefetching, and audio compression while delivering a responsive Material Design 3 user experience.",
    github: "https://github.com/Adhi290328/TuneSpot",
    demo: "#",
    color: "from-purple-500 to-indigo-500",
    demoCode: `// Sample Kotlin code for MediaSession and ExoPlayer integration
class AudioService : MediaSessionService() {
    private var mediaSession: MediaSession? = null
    private var exoPlayer: ExoPlayer? = null

    override fun onCreate() {
        super.onCreate()
        exoPlayer = ExoPlayer.Builder(this)
            .setAudioAttributes(AudioAttributes.DEFAULT, true)
            .setHandleAudioAttributes(true)
            .build()
        mediaSession = MediaSession.Builder(this, exoPlayer!!).build()
    }

    override fun onGetSession(controllerInfo: MediaSession.ControllerInfo): MediaSession? {
        return mediaSession
    }

    override fun onDestroy() {
        mediaSession?.let {
            it.player.release()
            it.release()
            mediaSession = null
        }
        super.onDestroy()
    }
}`
  },
  {
    id: 4,
    name: "QuickCommerce Backend",
    tagline: "Clean Architecture Backend",
    emoji: "🛍️",
    duration: "2025",
    domain: "Backend Systems | Enterprise Architecture",
    techStack: [
      "ASP.NET Core",
      "C#",
      "Clean Architecture",
      "SQL Server",
      "Entity Framework Core",
      "JWT",
      "Docker"
    ],
    overview: "Developed a production-ready e-commerce backend following Clean Architecture and Repository Pattern principles. Designed secure REST APIs with JWT authentication, role-based authorization, inventory management, order processing, payment integration, and an admin dashboard.",
    features: [
      "JWT authentication and role-based authorization",
      "Product, category, inventory, cart, and wishlist management",
      "Order processing with coupon support",
      "Payment gateway integration",
      "Admin dashboard and analytics",
      "Swagger documentation and Docker deployment"
    ],
    impact: "Built scalable business logic with validation, pagination, and robust API documentation, packaged into containers for cloud-native deployment.",
    github: "https://github.com/Adhi290328/QuickCommerce",
    demo: "#",
    color: "from-blue-500 to-cyan-500",
    demoCode: `// Sample C# Controller showing Clean Architecture & Repository Pattern
[Authorize]
[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly IUnitOfWork _unitOfWork;
    public ProductsController(IUnitOfWork unitOfWork) => _unitOfWork = unitOfWork;

    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] QueryParameters parameters)
    {
        var products = await _unitOfWork.Products.GetPagedAsync(parameters);
        return Ok(products);
    }
}`
  },
  {
    id: 5,
    name: "QuickCommerce Mobile App",
    tagline: "Instamart-Style E-Commerce App",
    emoji: "📱",
    duration: "2025",
    domain: "Mobile Development | Cross-Platform | Payments",
    techStack: [
      "Flutter",
      "Dart",
      "Riverpod",
      "REST API",
      "Razorpay"
    ],
    overview: "Built a cross-platform grocery shopping application with Flutter, providing a seamless shopping experience from product browsing to secure checkout. Integrated the ASP.NET Core backend for real-time product data, payments, and order tracking.",
    features: [
      "Product catalog with search and categories",
      "Cart and wishlist management",
      "Flexible quantity selection (250g, 500g, 1kg, etc.)",
      "Secure checkout with Razorpay integration",
      "Address management and order tracking",
      "Responsive and intuitive Flutter UI"
    ],
    impact: "Delivered a clean and responsive user interface with complete features for an end-to-end commerce experience.",
    github: "https://github.com/Adhi290328/quick-commerce-mobile",
    demo: "#",
    color: "from-pink-500 to-rose-500",
    demoCode: `// Sample Flutter Riverpod Provider for Cart State Management
class CartNotifier extends StateNotifier<List<CartItem>> {
  CartNotifier() : super([]);

  void addItem(Product product, String variant) {
    state = [...state, CartItem(product: product, variant: variant, quantity: 1)];
  }

  void updateQuantity(String id, int quantity) {
    state = [
      for (final item in state)
        if (item.product.id == id) item.copyWith(quantity: quantity) else item
    ];
  }
}

final cartProvider = StateNotifierProvider<CartNotifier, List<CartItem>>((ref) => CartNotifier());`
  },
  {
    id: 6,
    name: "Microservices Order Management System",
    tagline: "Resilient Distributed Microservices",
    emoji: "⚙️",
    duration: "2025",
    domain: "Distributed Systems | Cloud Native",
    techStack: [
      "ASP.NET Core",
      "Ocelot API Gateway",
      "Polly",
      "SQL Server",
      "Docker"
    ],
    overview: "Designed and implemented a distributed microservices architecture by separating Product and Order services with an API Gateway. Improved system reliability using Polly for retry policies, circuit breakers, and timeout handling.",
    features: [
      "Independent Product and Order microservices",
      "API Gateway using Ocelot",
      "Circuit breaker, retry, and timeout policies with Polly",
      "Service-to-service communication using HttpClientFactory",
      "Independent databases for each service",
      "Docker-ready architecture"
    ],
    impact: "Enabled independent service deployment and scalability while improving system reliability and fault tolerance.",
    github: "https://github.com/Adhi290328/MicroservicesOMS",
    demo: "#",
    color: "from-blue-600 to-indigo-600",
    demoCode: `// Sample C# config using Polly for Retry and Circuit Breaker
services.AddHttpClient("OrderService", client => {
    client.BaseAddress = new Uri("http://orderservice/");
})
.AddTransientHttpErrorPolicy(policy => policy.WaitAndRetryAsync(3, _ => TimeSpan.FromMilliseconds(500)))
.AddTransientHttpErrorPolicy(policy => policy.CircuitBreakerAsync(
    handledEventsAllowedBeforeBreaking: 5,
    durationOfBreak: TimeSpan.FromSeconds(30)
));`
  },
  {
    id: 7,
    name: "SkillSwap Backend",
    tagline: "Peer-to-Peer Skill Marketplace REST API",
    emoji: "🤝",
    duration: "2025",
    domain: "Backend Systems | REST API | Security",
    techStack: [
      "ASP.NET Core",
      "C#",
      "SQL Server",
      "Entity Framework Core",
      "JWT",
      "BCrypt"
    ],
    overview: "Developed a secure REST API for a peer-to-peer skill marketplace connecting mentors and learners. Implemented authentication, role-based authorization, skill management, booking workflows, and secure password hashing.",
    features: [
      "Mentor and learner authentication",
      "JWT-based authorization",
      "Skill listing and management",
      "Booking and scheduling system",
      "Secure password hashing with BCrypt",
      "Repository Pattern with Entity Framework Core"
    ],
    impact: "Delivered a clean, secure database schema and booking workflow supporting a collaborative learner-mentor network.",
    github: "https://github.com/Adhi290328/SkillSwap",
    demo: "#",
    color: "from-amber-500 to-yellow-500",
    demoCode: `// Sample C# Password Hashing using BCrypt
public class AuthService : IAuthService
{
    public string HashPassword(string password)
    {
        return BCrypt.Net.BCrypt.HashPassword(password);
    }

    public bool VerifyPassword(string password, string hashedPassword)
    {
        return BCrypt.Net.BCrypt.Verify(password, hashedPassword);
    }
}`
  }
];

export const personalInfo = {
  name: "ADHI SESHAN S",
  title: "Full Stack Developer | Mobile App Developer",
  email: "adhiseshanadhiseshan001@gmail.com",
  phone: "+91 6374366480",
  location: "Chennai, Tamil Nadu, India",
  bio: "Passionate developer specializing in building secure, scalable applications with expertise in full-stack backend development (.NET Core, ASP.NET Core, Microservices) and mobile application frameworks (Flutter, Jetpack Compose).",
  resume: "/resume.pdf",
  social: {
    github: "https://github.com/Adhi290328",
    linkedin: "https://www.linkedin.com/in/adhi-seshan-software-developer",
    twitter: "https://twitter.com/yourusername",
  }
};

export const skills = {
  languages: ["Python", "JavaScript", "TypeScript", "Dart", "Kotlin", "C#", "Java"],
  frameworks: ["ASP.NET Core", "React", "Flutter", "Jetpack Compose", "Flask", "Node.js", "Express", "Next.js", "ExoPlayer"],
  databases: ["SQL Server", "PostgreSQL", "Supabase", "Redis", "SQLite", "MongoDB", "Firebase"],
  tools: ["Git", "Docker", "VS Code", "Postman", "Swagger", "Power BI", "Figma", "Ocelot", "Polly", "WorkManager"],
  cybersecurity: ["JWT", "BCrypt", "VirusTotal API", "Shodan", "AbuseIPDB", "Wireshark", "Metasploit", "Nmap"],
  cloud: ["AWS", "Google Cloud", "Vercel", "Netlify", "Heroku"]
};

export const experience = [
  {
    title: "Software Developer Intern",
    company: "Company Name",
    duration: "Month Year - Month Year",
    description: "Developed and maintained web applications using React and Node.js. Collaborated with cross-functional teams to deliver high-quality software solutions.",
    technologies: ["React", "Node.js", "MongoDB"]
  }
];

export const education = [
  {
    degree: "Bachelor of Technology in Computer Science",
    institution: "Your University Name",
    duration: "2021 - 2025",
    grade: "8.5 CGPA",
    location: "City, State"
  }
];