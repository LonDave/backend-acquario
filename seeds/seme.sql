INSERT INTO visite (id, titolo, guida, livello, posti) VALUES
  (1, 'Squali del Mediterraneo', 'Chiara Bassi',  'adulti',   20),
  (2, 'Il mondo dei coralli',    'Nicola Ferri',  'famiglie', 15),
  (3, 'Pesci pagliaccio',        'Valeria Conti', 'scuole',    3),
  (4, 'Meduse luminose',         'Stefano Riva',  'famiglie', 25),
  (5, 'Tartarughe marine',       'Anna Moretti',  'adulti',   10);

INSERT INTO utenti (id, nome, email, ruolo) VALUES
  (1, 'Giulia Romano', 'giulia.romano@example.com', 'cliente'),
  (2, 'Matteo Bruno',  'matteo.bruno@example.com',  'cliente'),
  (3, 'Elena Villa',   'elena.villa@example.com',   'cliente'),
  (4, 'Davide Leone',  'davide.leone@example.com',  'cliente'),
  (5, 'Cassa',         'cassa@nereo.example',       'staff');

INSERT INTO prenotazioni (id, utente_id, visita_id) VALUES
  (1, 1, 1), (2, 2, 1),
  (3, 2, 3), (4, 3, 3), (5, 4, 3),
  (6, 3, 2),
  (7, 1, 5);
