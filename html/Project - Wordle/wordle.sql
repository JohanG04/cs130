-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 03, 2026 at 09:22 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `wordle`
--

-- --------------------------------------------------------

--
-- Table structure for table `games`
--

CREATE TABLE `games` (
  `game_ID` int(10) NOT NULL,
  `username` varchar(15) NOT NULL,
  `time` float NOT NULL,
  `word` varchar(5) NOT NULL,
  `score` int(10) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `username` varchar(15) NOT NULL,
  `password` varchar(255) NOT NULL,
  `cum_score` int(10) NOT NULL,
  `games_played` int(10) NOT NULL,
  `games_completed` int(10) NOT NULL,
  `time_played` float NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`username`, `password`, `cum_score`, `games_played`, `games_completed`, `time_played`) VALUES
('a', '$2y$12$aSC3IlSwVAqCieuGZb.U5OPudZ5NxpnQopEkb.Hf8tGjiNVmnkHIu', 3328, 27, 9, 116.9),
('person11', '$2y$10$SHFWHcqq0fXlAMOckaBvDOWEPDbqdlInDkbWzT3FeWNQvON837kbS', 0, 0, 0, 0),
('personB', '$2y$10$z9HouaPXOCQ9cx.4xvMzM.2HP8isgU5MlbB2SmjXGFQpTwVki0Axm', 64, 3, 3, 125.61),
('personC', '$2y$10$XiUlW487Lq0QqyqykbmFbugDqcbprBB3TA3AghtKn8xusSqxapzF2', 0, 1, 1, 7.7),
('personD', '$2y$10$o4Hlj7SBFQNxMuPi3YWGieY9Jvqe2m2BYYSmEdcxzXTgitY9hrPXO', 0, 1, 0, 0),
('personE', '$2y$10$PY99.pTaHbQDotWVueq3g.fQa0QRKeJUiTWvu8kTgQjyWpIIiVGYu', 0, 1, 1, 5.63),
('personF', '$2y$10$W0I7sECWdCaUIqf7f9iC9.4O46xzQaPGhStinL1EqKxP2PnYpdIai', 0, 1, 0, 0),
('personG', '$2y$10$mFrp1qebgOHjP1F1uLFvq.oJ4fFel7qwlU83Ev9rt60wxyiCZPQJO', 0, 1, 0, 0),
('personH', '$2y$10$NClCZcOctIjHC7cvXI07nezzKuwBHLur2rRHKQYRrhXfj3sMIHu4C', 0, 1, 0, 0),
('personI', '$2y$10$PdOy44t2Tf3PBZ3gNlCDfuAS7KhH6m2YrEoKz7Rl.4MD3TkZQ4p76', 0, 1, 1, 5.71),
('personJ', '$2y$10$si4lxOLZ9h1J0ISq384q5e6bVGXgwzAIf6pTMoVK2E/Faj2WG4P.C', 0, 1, 0, 0);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `games`
--
ALTER TABLE `games`
  ADD PRIMARY KEY (`game_ID`),
  ADD KEY `changeUser` (`username`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`username`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `games`
--
ALTER TABLE `games`
  MODIFY `game_ID` int(10) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `games`
--
ALTER TABLE `games`
  ADD CONSTRAINT `changeUser` FOREIGN KEY (`username`) REFERENCES `users` (`username`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
