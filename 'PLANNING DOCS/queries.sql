--! This file is a reminder to submit:

--* Schema visualiser screenshot 
see './database-schema.jpg' and './database-planning-OneToMany.png'

--* SQL queries from your editor on Supabase

--TODO: create anime table
CREATE TABLE IF NOT EXISTS anime (
  id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  anime_name VARCHAR,
  studio VARCHAR,
  year INT,
  synopsis TEXT,
  image_url TEXT
);

-- insert anime data
INSERT INTO anime (anime_name, studio, year, synopsis, image_url) VALUES 
('Jujutsu Kaisen', 'MAPPA', 2021, 'Although born with tremendous power, Itadori Yuji lives a completely ordinary life. One day, to save a classmate, he eats a cursed finger, and now Ryomen Sukuna lives in Itadori’s soul. Guided by the Jujutsu Sorcerers, he joins the Tokyo Metropolitan Jujutsu Technical High School, an organization that fights the curses. Now begins the heroic tale of a boy who became a curse to end a curse.', 'https://a.storyblok.com/f/178900/1064x1596/f7d80cd739/85bff91a3d0bfdf40f279392677ae7081606251271_main.png/m/filters:quality(95)format(webp)'),
('Dan Da Dan', 'Science Saru', 2024, 'DAN DA DAN is a supernatural action-comedy anime based on Yukinobu Tatsu’s hit manga, blending ghosts, aliens, and teenage romance. When high schooler Momo, who comes from a family of spirit mediums and scoffs at aliens, meets occult-obsessed Okarun, who believes in extraterrestrials, their rivalry leads them to confront real paranormal threats. Momo awakens her spiritual powers, while Okarun gains a cursed ability, forcing them to team up against yokai, UFOs, and otherworldly chaos.', 'https://a.storyblok.com/f/178900/4017x5680/24cddc5e39/dan-da-dan-base-assets-2x3.jpg/m/filters:quality(95)format(webp)'),
('Fire Force', 'David Production', 2019, 'Tokyo is burning, and citizens are mysteriously suffering from spontaneous human combustion all throughout the city! Responsible for snuffing out this inferno is the Fire Force, and Shinra is ready to join their fight. Now, as part of Company 8, he’ll use his devil’s footprints to help keep the city from turning to ash! But his past and a burning secret behind the scenes could set everything ablaze.', 'https://a.storyblok.com/f/178900/1064x1596/7394dd442d/fire-force-season-3-key-art.png/m/filters:quality(95)format(webp)'),
('Gachiakuta', 'Bones Film', 2025, 'In a floating city where the rich discard their waste—and people—Rudo is framed for murder and thrown into the Pit, where a hellscape of mutated trash beasts dwell. To survive, he must wield a new power and join the rogue Cleaners. Rudo doesn’t just aim to battle monsters, but the corrupt who cast him into Hell.', 'https://a.storyblok.com/f/178900/1064x1596/1fd33f9bbd/gachiakuta-key-visual.png/m/filters:quality(95)format(webp)')

--TODO: create comments table
CREATE TABLE IF NOT EXISTS comments (
id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
visitor_name VARCHAR(255),
visitor_comment TEXT,
anime_id INT REFERENCES anime(id) -- foreign key is not generated; you need to add it!
);

-- insert comments data
INSERT INTO comments (visitor_name, visitor_comment, anime_id) VALUES 
('Manny', 'Fantastic!',1), ('Tim','Awesome anime!',2), ('Bertie','Cool anime!',3) RETURNING *;

-- ================================================================ --

-- select everything from rollercoasters
SELECT * FROM rollercoasters

-- select everything from rollercoasters with specific id
SELECT * FROM rollercoasters WHERE id = 1