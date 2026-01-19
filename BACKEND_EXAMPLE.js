// ============================================
// EXEMPLE D'IMPLÉMENTATION BACKEND
// ============================================
// Ce fichier montre comment implémenter le backend
// Pour que l'app fonctionne correctement
//
// Technologies: Node.js + Express + MongoDB
// ============================================

const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors({
  origin: ['http://localhost:8081', 'http://localhost:19006'],
}));

// ============================================
// MOCK DATABASE (À remplacer par MongoDB)
// ============================================

let users = [];
let panoramas = [];
let nextPanoramaId = 1;

// ============================================
// AUTHENTIFICATION
// ============================================

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// POST /api/auth/signup
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    // Validation
    if (!email || !password || !name) {
      return res.status(400).json({ message: 'Tous les champs sont requis' });
    }

    // Vérifier si l'utilisateur existe
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ message: 'Email déjà utilisé' });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Créer l'utilisateur
    const newUser = {
      id: 'user_' + Date.now(),
      email,
      password: hashedPassword,
      name,
      createdAt: new Date(),
    };

    users.push(newUser);

    // Générer le token JWT
    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: { id: newUser.id, email, name },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/auth/login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email et mot de passe requis' });
    }

    // Trouver l'utilisateur
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }

    // Vérifier le mot de passe
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }

    // Générer le token JWT
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: { id: user.id, email: user.email, name: user.name },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ============================================
// AUTHENTIFICATION MIDDLEWARE
// ============================================

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Token manquant' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Token invalide' });
    }
    req.userId = decoded.userId;
    next();
  });
};

// ============================================
// PANORAMAS API
// ============================================

// GET /api/panoramas - Lister tous les panoramas
app.get('/api/panoramas', authenticateToken, (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const pageSize = 10;

    // Filtrer les panoramas de l'utilisateur
    const userPanoramas = panoramas.filter(p => p.userId === req.userId);
    
    // Paginer
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedPanoramas = userPanoramas.slice(start, end);

    res.json({
      data: paginatedPanoramas,
      total: userPanoramas.length,
      page,
      pageSize,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/panoramas/:id - Récupérer un panorama
app.get('/api/panoramas/:id', authenticateToken, (req, res) => {
  try {
    const panorama = panoramas.find(
      p => p.id === req.params.id && p.userId === req.userId
    );

    if (!panorama) {
      return res.status(404).json({ message: 'Panorama non trouvé' });
    }

    res.json(panorama);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/panoramas - Créer un panorama
app.post('/api/panoramas', authenticateToken, (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Titre requis' });
    }

    const newPanorama = {
      id: 'pano_' + nextPanoramaId++,
      title,
      description: description || '',
      thumbnail: '', // URL or base64
      url: '',
      userId: req.userId,
      shareLink: `https://pano360.app/view/pano_${nextPanoramaId - 1}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    panoramas.push(newPanorama);

    res.status(201).json(newPanorama);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT /api/panoramas/:id - Modifier un panorama
app.put('/api/panoramas/:id', authenticateToken, (req, res) => {
  try {
    const panorama = panoramas.find(
      p => p.id === req.params.id && p.userId === req.userId
    );

    if (!panorama) {
      return res.status(404).json({ message: 'Panorama non trouvé' });
    }

    // Mettre à jour les champs
    panorama.title = req.body.title || panorama.title;
    panorama.description = req.body.description || panorama.description;
    panorama.updatedAt = new Date();

    res.json(panorama);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/panoramas/:id - Supprimer un panorama
app.delete('/api/panoramas/:id', authenticateToken, (req, res) => {
  try {
    const index = panoramas.findIndex(
      p => p.id === req.params.id && p.userId === req.userId
    );

    if (index === -1) {
      return res.status(404).json({ message: 'Panorama non trouvé' });
    }

    const deleted = panoramas.splice(index, 1);

    res.json({ message: 'Panorama supprimé', deleted });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/panoramas/:id/share - Générer un lien de partage
app.post('/api/panoramas/:id/share', authenticateToken, (req, res) => {
  try {
    const panorama = panoramas.find(
      p => p.id === req.params.id && p.userId === req.userId
    );

    if (!panorama) {
      return res.status(404).json({ message: 'Panorama non trouvé' });
    }

    res.json({
      shareLink: panorama.shareLink,
      shareToken: 'share_token_' + Date.now(),
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ============================================
// HEALTH CHECK
// ============================================

app.get('/health', (req, res) => {
  res.json({ status: 'API OK', timestamp: new Date() });
});

// ============================================
// ERREUR 404
// ============================================

app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint non trouvé' });
});

// ============================================
// DÉMARRER LE SERVEUR
// ============================================

app.listen(PORT, () => {
  console.log(`✅ API Panorama 360° démarrée sur http://localhost:${PORT}`);
  console.log(`📍 Health Check: http://localhost:${PORT}/health`);
});

// ============================================
// EXEMPLE D'UTILISATION AVEC CURL
// ============================================

/*
# 1. S'INSCRIRE
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "John Doe"
  }'

# Réponse:
# {
#   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
#   "user": {
#     "id": "user_1234567890",
#     "email": "user@example.com",
#     "name": "John Doe"
#   }
# }

# 2. SE CONNECTER
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'

# 3. CRÉER UN PANORAMA
# Utiliser le token reçu ci-dessus
curl -X POST http://localhost:5000/api/panoramas \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN_RECU_ICI" \
  -d '{
    "title": "Salon moderne",
    "description": "Belle maison avec vue panoramique"
  }'

# 4. RÉCUPÉRER LES PANORAMAS
curl -X GET http://localhost:5000/api/panoramas?page=1 \
  -H "Authorization: Bearer TOKEN_RECU_ICI"

# 5. RÉCUPÉRER UN PANORAMA SPÉCIFIQUE
curl -X GET http://localhost:5000/api/panoramas/pano_1 \
  -H "Authorization: Bearer TOKEN_RECU_ICI"

# 6. MODIFIER UN PANORAMA
curl -X PUT http://localhost:5000/api/panoramas/pano_1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN_RECU_ICI" \
  -d '{
    "title": "Salon moderne - Modifié"
  }'

# 7. SUPPRIMER UN PANORAMA
curl -X DELETE http://localhost:5000/api/panoramas/pano_1 \
  -H "Authorization: Bearer TOKEN_RECU_ICI"

# 8. GÉNÉRER UN LIEN DE PARTAGE
curl -X POST http://localhost:5000/api/panoramas/pano_1/share \
  -H "Authorization: Bearer TOKEN_RECU_ICI"
*/
