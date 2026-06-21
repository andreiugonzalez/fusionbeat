USE fusionbeat;

-- Inserción de Categorías
INSERT INTO categories (id, name, description, cover_image, icon) VALUES
(1, 'Salsa', 'Aprende los ritmos caribeños, vueltas fluidas y pasos clásicos de la salsa casino y salsa en línea.', '/videosprueba/fotosalsa.jfif', 'Flame'),
(2, 'Hip Hop', 'Estilo urbano enérgico enfocado en el ritmo, popping, locking y bounce moderno.', '/videosprueba/hiphopfoto.jpg', 'Dribbble'),
(3, 'Breakdance', 'Domina el toprock, footwork, freeze y acrobacias espectaculares de suelo.', '/videosprueba/breakdancefoto.avif', 'Zap'),
(4, 'Bachata', 'Danza sensual de República Dominicana centrada en el movimiento de cadera y la conexión.', '/videosprueba/bachatafoto.jpg', 'Heart'),
(5, 'Electro Dance', 'Movimientos de brazos ultra veloces combinados con juegos de pies al ritmo de la música electrónica.', '/videosprueba/electrodancefoto.jfif', 'Activity');

-- Inserción de Videos (Mezcla de tutoriales y videos libres de la comunidad)
INSERT INTO videos (id, title, description, video_url, creator_name, creator_avatar, likes_count, category_id, type, difficulty) VALUES
-- Salsa
(1, 'Paso Básico de Salsa - Paso a Paso', 'Aprende las posiciones de los pies y los tiempos de la salsa clásica para principiantes.', 'https://assets.mixkit.co/videos/preview/mixkit-woman-dancing-alone-in-a-room-with-warm-light-41870-large.mp4', 'Prof. Carlos Ruiz', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60', 142, 1, 'tutorial', 'Principiante'),
(2, 'Brillo de Salsa Casino en Pareja', 'Improvisación fluida y juegos de pies en nuestra práctica de fin de semana.', 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-dancing-modern-jazz-41874-large.mp4', 'Laura & Diego', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=60', 89, 1, 'libre', 'Intermedio'),

-- Hip Hop
(3, 'Fundamentos del Popping y Bounce', 'Explicación detallada de cómo contraer los músculos al ritmo y mantener el bounce.', 'https://assets.mixkit.co/videos/preview/mixkit-man-dancing-hip-hop-in-the-street-41871-large.mp4', 'B-Boy Jey', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60', 256, 2, 'tutorial', 'Principiante'),
(4, 'Rutina de Hip Hop Urbana en la Calle', 'Coreografía rápida con el crew al ritmo de trap old-school.', 'https://assets.mixkit.co/videos/preview/mixkit-group-of-young-people-dancing-in-a-studio-41873-large.mp4', 'Urban Crew', 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=60', 432, 2, 'libre', 'Avanzado'),

-- Breakdance
(5, 'Cómo hacer un Windmill (Molino) desde cero', 'Tutorial de power moves: aprende a rotar en la espalda sin lastimarte.', 'https://assets.mixkit.co/videos/preview/mixkit-breakdancer-performing-in-a-neon-lit-room-41872-large.mp4', 'B-Boy Freeze', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60', 312, 3, 'tutorial', 'Avanzado'),
(6, 'Práctica de Footwork & Baby Freeze', 'Session libre combinando toprock y congeladas de nivel intermedio.', 'https://assets.mixkit.co/videos/preview/mixkit-guy-dancing-breakdance-on-the-street-41875-large.mp4', 'Lil Spin', 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=60', 198, 3, 'libre', 'Intermedio'),

-- Bachata
(7, 'Movimiento de Caderas Bachata Dominicana', 'Tutorial enfocado en el golpe de cadera en el cuarto tiempo.', 'https://assets.mixkit.co/videos/preview/mixkit-woman-dancing-alone-in-a-room-with-warm-light-41870-large.mp4', 'Elena Castro', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60', 165, 4, 'tutorial', 'Principiante'),
(8, 'Bachata Sensual Freestyle al atardecer', 'Dejándonos llevar por el sonido y la guitarra dominicana.', 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-dancing-modern-jazz-41874-large.mp4', 'Marcos & Sofía', 'https://images.unsplash.com/photo-1489980508314-941910ded1f4?w=100&auto=format&fit=crop&q=60', 210, 4, 'libre', 'Intermedio'),

-- Electro Dance
(9, 'Brazos Rápidos: El Látigo y la Hélice', 'Tutorial avanzado para coordinar giros veloces de hombros y codos.', 'https://assets.mixkit.co/videos/preview/mixkit-breakdancer-performing-in-a-neon-lit-room-41872-large.mp4', 'CyberArm', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=60', 98, 5, 'tutorial', 'Avanzado'),
(10, 'Electro Freestyle con luces de Neón', 'Sesión nocturna de electro dance con pulseras LED.', 'https://assets.mixkit.co/videos/preview/mixkit-guy-dancing-breakdance-on-the-street-41875-large.mp4', 'NeonDancer', 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&auto=format&fit=crop&q=60', 123, 5, 'libre', 'Principiante');

-- Inserción de Mensajes Iniciales
INSERT INTO messages (id, sender_name, sender_avatar, content, channel) VALUES
(1, 'B-Boy Jey', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60', '¡Hola a todos! Bienvenidos a FusionBeat. ¿Alguien listo para practicar hoy?', 'General'),
(2, 'Laura & Diego', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=60', '¡Hola Carlos! Sí, hoy subiremos un video nuevo de nuestra sesión de salsa casino.', 'General'),
(3, 'Elena Castro', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60', '¿Qué les pareció el nuevo tutorial de Bachata Dominicana? Si tienen dudas me avisan.', 'General'),
(4, 'Lil Spin', 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=60', '¡Acabo de subir mi práctica de Footwork y Baby Freeze, dejen sus opiniones!', 'General');
