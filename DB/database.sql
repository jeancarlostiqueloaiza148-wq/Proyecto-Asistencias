CREATE DATABASE  IF NOT EXISTS `proyecto_asistencias` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `proyecto_asistencias`;
-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: proyecto_asistencias
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `learner`
--

DROP TABLE IF EXISTS `learner`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `learner` (
  `id` int NOT NULL AUTO_INCREMENT,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `document_type` enum('CC','TI','CE','PASAPORTE') NOT NULL,
  `document_number` varchar(20) NOT NULL,
  `active` tinyint(1) NOT NULL DEFAULT '1',
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `document_number` (`document_number`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `learner`
--

LOCK TABLES `learner` WRITE;
/*!40000 ALTER TABLE `learner` DISABLE KEYS */;
INSERT INTO `learner` VALUES (3,'Zara Daniela','Ñustes Castro','CC','1076737818',1,'2026-08-13 14:26:23','2026-08-13 14:26:23'),(4,'Danilo Javier','Forero','CC','22222333',1,'2026-08-13 14:39:17','2026-08-13 14:45:01'),(5,'Andres Mauricio','Ñustes Castro','CC','1111115039',1,'2026-08-13 14:50:16','2026-08-13 14:50:16'),(6,'Andres','Diaz','CC','1212332212',1,'2026-08-13 14:50:49','2026-08-13 14:50:49'),(7,'Sebastian ','Calderon','CC','7788456',1,'2026-08-13 14:52:56','2026-08-13 14:52:56'),(8,'Dylan','Alarcon','CC','2198075',1,'2026-08-13 14:53:47','2026-08-13 14:53:47'),(9,'Tania','Ducuara','CC','10946382',1,'2026-08-13 14:54:08','2026-08-13 14:54:08'),(10,'Natalia','Reyes Pancha','CC','56473829',1,'2026-08-13 14:54:25','2026-08-13 14:54:25'),(11,'Stefany ','Vasquez','CC','33324311',1,'2026-08-13 14:54:55','2026-08-13 14:54:55'),(12,'Kelly Tatiana','Capera','TI','283829192',1,'2026-08-13 14:55:31','2026-08-13 14:58:59'),(13,'Sebastian','Cabezas','CC','388392925',1,'2026-08-13 14:55:52','2026-08-13 14:55:52'),(14,'Jean Carlos','Tique','CC','23343876',1,'2026-08-13 14:56:16','2026-08-13 14:56:16'),(15,'Camilo','Bentancourt','CC','29870001',1,'2026-08-13 14:56:51','2026-08-13 14:56:51'),(16,'Yeison','Stid','CC','87666787',1,'2026-08-13 14:57:14','2026-08-13 14:57:14'),(17,'Santiago ','Ñustes','CC','1076745140',1,'2026-08-13 14:58:09','2026-08-13 14:58:09'),(18,'pepe la ardilla','Ñustes','CC','1234567891',1,'2026-08-13 15:35:56','2026-08-13 15:35:56'),(19,'Jose antonio ','Aguilar','CC','39387732',1,'2026-08-13 17:01:54','2026-08-13 17:01:54'),(20,'Kelly Tatiana','Capera Montiel','CC','3249443943',1,'2026-08-14 01:02:32','2026-08-14 01:02:32');
/*!40000 ALTER TABLE `learner` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `presence`
--

DROP TABLE IF EXISTS `presence`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `presence` (
  `id` int NOT NULL AUTO_INCREMENT,
  `learner_id` int NOT NULL,
  `date` date NOT NULL,
  `attended` tinyint(1) NOT NULL,
  `observation` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_learner_date` (`learner_id`,`date`),
  CONSTRAINT `fk_presence_learner` FOREIGN KEY (`learner_id`) REFERENCES `learner` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=40 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `presence`
--

LOCK TABLES `presence` WRITE;
/*!40000 ALTER TABLE `presence` DISABLE KEYS */;
INSERT INTO `presence` VALUES (2,3,'2026-08-13',1,NULL),(3,4,'2026-08-13',1,NULL),(4,5,'2026-08-13',1,NULL),(5,6,'2026-08-13',1,NULL),(6,7,'2026-08-13',1,NULL),(7,8,'2026-08-13',1,NULL),(8,9,'2026-08-13',1,NULL),(9,10,'2026-08-13',1,NULL),(10,11,'2026-08-13',0,NULL),(11,17,'2026-08-13',0,'Excusa medica\n'),(12,18,'2026-08-13',0,'diarrea'),(31,19,'2026-08-13',0,NULL),(34,12,'2026-08-13',1,NULL),(35,13,'2026-08-13',1,NULL),(36,14,'2026-08-13',1,NULL),(37,15,'2026-08-13',1,NULL),(38,16,'2026-08-13',0,NULL),(39,20,'2026-08-13',0,NULL);
/*!40000 ALTER TABLE `presence` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `role` varchar(50) NOT NULL DEFAULT 'learner',
  `active` tinyint(1) NOT NULL DEFAULT '1',
  `createdAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES (1,'Juan Pérez','juan@gmail.com','admin',1,'2026-08-10 15:03:45','2026-08-10 15:03:45');
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-08-14 12:11:48
