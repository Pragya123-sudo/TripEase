-- MySQL dump 10.13  Distrib 8.0.36, for Win64 (x86_64)
--
-- Host: localhost    Database: tripease_db
-- ------------------------------------------------------
-- Server version	8.0.37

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
-- Table structure for table `admin`
--

DROP TABLE IF EXISTS `admin`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `admin` (
  `email` varchar(45) NOT NULL,
  `name` varchar(45) NOT NULL,
  `password` varchar(45) NOT NULL,
  `phone` varchar(15) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `profile_pic` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `admin`
--

LOCK TABLES `admin` WRITE;
/*!40000 ALTER TABLE `admin` DISABLE KEYS */;
INSERT INTO `admin` VALUES ('admin@gmail.com','Pragya Gupta','admin123','7905450865','Welcome Admin!','19471310_dietitian11Girl.jpg');
/*!40000 ALTER TABLE `admin` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `booking`
--

DROP TABLE IF EXISTS `booking`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `booking` (
  `booking_id` int NOT NULL AUTO_INCREMENT,
  `booking_request_date` date NOT NULL,
  `booking_status` varchar(300) NOT NULL,
  `planner_email` varchar(45) NOT NULL,
  `planner_response` varchar(300) NOT NULL,
  `total_person` int NOT NULL,
  `user_email` varchar(45) NOT NULL,
  `user_message` varchar(400) NOT NULL,
  `user_name` varchar(45) NOT NULL,
  `whatsapp_no` varchar(45) NOT NULL,
  `trip_id` int NOT NULL,
  PRIMARY KEY (`booking_id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `booking`
--

LOCK TABLES `booking` WRITE;
/*!40000 ALTER TABLE `booking` DISABLE KEYS */;
INSERT INTO `booking` VALUES (8,'2026-04-06','Accepted','skywayholidays@gmail.com','Your trip booking has been confirmed',5,'pankaj@gmail.com','Food should be of best quality!','Pragya Gupta','7905450865',2),(9,'2026-04-06','Rejected','destination@gmail.com','Your trip booking has been Rejected due to some reason',4,'pankaj@gmail.com','It should be wonderful!!','Pranjli Yadav','8429383750',5),(10,'2026-04-06','Accepted','royalroutetourism@gmail.com','Your trip booking has been confirmed',3,'shambhavi@gmail.com','It be relaxing tour!','Shambhavi Pathak','6201428897',7),(11,'2026-04-07','Accepted','happytrailstravel@gmail.com','Your trip booking has been confirmed',5,'pragyagupta411@gmail.com','Place should be adventures!','Pragya Gupta','7905450865',8),(12,'2026-04-08','pending','destination@gmail.com','',11,'pragyagupta411@gmail.com','It should be fun!','Anant Gupta','9305307393',3),(13,'2026-04-08','Accepted','destination@gmail.com','Your trip booking has been confirmed',5,'nisha@gmail.com','It should be adventures trip!','Nisha Yadav','9005204459',9),(14,'2026-04-10','pending','blueskyvoyages@gmail.com','',5,'radha@gmail.com','It should be worth!','Radhika Sharma','9305307393',10),(15,'2026-04-11','pending','globetrottourtours@gmail.com','',2,'mohit@gmail.com','It should be cost worth trip!','Mohit Singh','9129353390',11);
/*!40000 ALTER TABLE `booking` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `contact`
--

DROP TABLE IF EXISTS `contact`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `contact` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(255) DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `phone` varchar(255) DEFAULT NULL,
  `question` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=22 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `contact`
--

LOCK TABLES `contact` WRITE;
/*!40000 ALTER TABLE `contact` DISABLE KEYS */;
INSERT INTO `contact` VALUES (13,'pragya@gmail.com','Pragya','8958748877','How to connect with portal?'),(14,'shraddha@gmail.com','Shraddha','9874587488','How to book tickets?'),(15,'shraddha@gmail.com','Shraddha','9857854854','How to ask to travel queries to bot?'),(16,'riya@gmail.com','Riya','9685745263','How to plan route?'),(17,'preeti@gmail.com','Preeti','9685745454','Want to best best travel place?'),(21,'pragyagupta411@gmail.com','Pragya Gupta','7896584520','How to connect with travel planners?');
/*!40000 ALTER TABLE `contact` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `feedback`
--

DROP TABLE IF EXISTS `feedback`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `feedback` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(45) NOT NULL,
  `rating` varchar(5) NOT NULL,
  `review` varchar(255) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `feedback`
--

LOCK TABLES `feedback` WRITE;
/*!40000 ALTER TABLE `feedback` DISABLE KEYS */;
INSERT INTO `feedback` VALUES (6,'raghav@gmail.com','5','very helpful for me while traveling'),(7,'radha@gmail.com','4','Satisfied'),(9,'nisha@gmail.com','5','Amazing trip, everything was perfectly planned!'),(10,'shambhavi@gmail.com','4','24/7 chatbot support is a big plus!'),(11,'kunal@gmail.com','5','Very Helpul while traveling!'),(12,'pankaj@gmail.com','5','Very helpful!'),(13,'priya@gmail.com','5','My travel experience was so wonderful with chatbot!'),(14,'shraddha@gmail.com','4','Overall every thing was perfect but the food quality should be better.'),(15,'mohit@gmail.com','5','It was very simple to book for trips!');
/*!40000 ALTER TABLE `feedback` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `travel_planner`
--

DROP TABLE IF EXISTS `travel_planner`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `travel_planner` (
  `email` varchar(45) NOT NULL,
  `address` varchar(150) NOT NULL,
  `city` varchar(100) NOT NULL,
  `companyname` varchar(150) NOT NULL,
  `name` varchar(50) NOT NULL,
  `password` varchar(45) NOT NULL,
  `phone` varchar(10) NOT NULL,
  `registrationnumber` varchar(45) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `profile_pic` varchar(255) DEFAULT NULL,
  `status` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `travel_planner`
--

LOCK TABLES `travel_planner` WRITE;
/*!40000 ALTER TABLE `travel_planner` DISABLE KEYS */;
INSERT INTO `travel_planner` VALUES ('blueskyvoyages@gmail.com','Near Food Valley','Lucknow','BlueSky Voyages','Kiran Singh','1234','8953182731','BLUE2731','Welcome Company!','40452302_dietitian10Girl.jpg','true'),('destination@gmail.com','Near City Cafe','Agra','Dream Destination','Sahil Mishra','1234','9129353390','DREAM3390','Welcome Company!','39151879_dietitian1.jpg','true'),('globetrottourtours@gmail.com','near perfume town','Kanpur','GlobeTrotter Tours','Pranjli Yadav','1234','8429383750','GLOBE3750','Welcome Company!','39291442_dietitian8Girl.jpg','true'),('happytrailstravel@gmail.com','Near Sector 17 Plaza','Delhi','Happy Trails Travel','Prakhar Verma','1234','9695296581','HAPPY6581','Welcome Company!','25773225_dietitian4.jpg','true'),('royalroutetourism@gmail.com','Near Sadar Bazaar','Lucknow','Royal Route Tourism','Shivam Kapoor','1234','9540419102','ROYAL9102','Welcome Company!','53326202_dietitian3.jpg','true'),('skywayholidays@gmail.com','Near Cinema Road','Chennai','SkyWay Holidays','Kunal Sharma','1234','9305307393','SKY7393','Welcome Company!','39355212_dietitian2.jpg','true'),('sunrisegetaways@gmail.com','Near Cinema Road','Chennai','Sunrise Getaways','Bhavya Sharma','1234','9838003125','SUN3125','Welcome Company!','87364438_dietitian11Girl.jpg','true'),('wanderworldtravel@gmail.com','Near Satellite Road','Varanasi','WanderWorld Travels','Parul Rastogi','1234','9455038129','WANDER8129','Welcome Company!','70414721_dietitian9Girl.jpg','true');
/*!40000 ALTER TABLE `travel_planner` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `trip_package`
--

DROP TABLE IF EXISTS `trip_package`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `trip_package` (
  `id` int NOT NULL AUTO_INCREMENT,
  `chargeper_person` varchar(20) NOT NULL,
  `trip_date` date NOT NULL,
  `description` varchar(200) NOT NULL,
  `destination` varchar(100) NOT NULL,
  `duration` varchar(100) NOT NULL,
  `planner_email` varchar(45) NOT NULL,
  `trip_name` varchar(100) NOT NULL,
  `trip_status` varchar(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `trip_package`
--

LOCK TABLES `trip_package` WRITE;
/*!40000 ALTER TABLE `trip_package` DISABLE KEYS */;
INSERT INTO `trip_package` VALUES (1,'2500','2026-03-28','Cool, scenic hill station with peaceful views and fresh air.','Hill Station','7 Days','skywayholidays@gmail.com','Summer Vacation','active'),(2,'5500','2026-03-31','Snowy mountains, cool breeze, adventure sports, peaceful nature views everywhere.','Manali','10 Days','skywayholidays@gmail.com','Mountain Escape','active'),(3,'4500','2026-04-03','Sunny beaches, nightlife fun, water sports, relaxing vibes, golden sands.','Goa','5 Days','destination@gmail.com','Beach Bliss','active'),(4,'3500','2026-04-05','Serene lakes, green hills, boating fun, fresh air, peaceful surroundings.','Nainital','6 Days','wanderworldtravel@gmail.com','Nature Retreat','active'),(5,'4500','2026-04-05','River rafting, camping tents, bonfire nights, adventure, spiritual peaceful vibes.','Rishikesh','4 Days','destination@gmail.com','Forest Camping','active'),(6,'4500','2026-03-29','Golden sand dunes, camel rides, cultural shows, desert camping nights.','Jaisalmer','7 Days','wanderworldtravel@gmail.com','Desert Safari','active'),(7,'5500','2026-04-11','Beautiful valleys, snow peaks, gardens, lakes, unforgettable scenic beauty experience.','Kashmir','10 Days','royalroutetourism@gmail.com','Valley Tour','active'),(8,'6500','2026-05-10','Cool climate, scenic views, toy train ride, shopping, colonial charm.','Shimla','6 Days','happytrailstravel@gmail.com','Hill Adventure','active'),(9,'7500','2026-04-16','Arrival, Mall Road visit, toy train ride, Peace Pagoda, overnight stay.\nTiger Hill sunrise, Batasia Loop, monastery, tea gardens, departure.','Darjeeling','2 Days','destination@gmail.com','Sunrise Point','active'),(10,'6999','2026-04-26','Arrival, Ganga aarti, local visit; next day river rafting, camping, bonfire night, departure.','Rishikesh','2 Days','blueskyvoyages@gmail.com','River Adventure','active'),(11,'4500','2026-05-10','Arrival, Ganga Aarti, Kashi Vishwanath darshan; next day temple visits, ghat walk, spiritual experience, departure.','Varanasi','2 Days','globetrottourtours@gmail.com','Divine Kashi Yatra','active'),(12,'2999','2026-05-04','Arrival, Ram Mandir darshan, aarti; next day Hanuman Garhi, Sarayu river, departure.','Ayodhya','2 Days','globetrottourtours@gmail.com','Ayodhya Ram Darshan','active'),(13,'10999','2026-05-30','Arrival Port Blair, Cellular Jail; next day Havelock Island; third day snorkeling; fourth day departure.','Andaman','4 Days','skywayholidays@gmail.com','Island Bliss','active'),(14,'700','2026-04-26','We will explore the culture of varanasi.','Varanasi','1 Day','sunrisegetaways@gmail.com','Summer Vacation','active');
/*!40000 ALTER TABLE `trip_package` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `email` varchar(45) NOT NULL,
  `city` varchar(100) NOT NULL,
  `name` varchar(50) NOT NULL,
  `password` varchar(45) NOT NULL,
  `phone` varchar(10) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `profile_pic` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES ('kunal@gmail.com','Delhi','Kunal ','1234','9685748596','Welcome User!','33474844_user1.jpeg'),('mohit@gmail.com','Hyderabad','Mohit Singh','1234','9685352541','Welcome User!','86357354_user5.jpg'),('nisha@gmail.com','Varanasi','Nisha Yadav','1234','9685748585','Welcome User!','33556082_user7Girl.jpg'),('pankaj@gmail.com','Jaipur','Pankaj Pandey','1234','9857485632','Welcome User!','33645299_user2.jpg'),('pragyagupta411@gmail.com','Bangalore','Pragya Gupta','1234','7451288963','Welcome User!','33815184_user8Girl.jpg'),('priya@gmail.com','Hyderabad','Priya','1234','9966558852','Welcome User!','77035146_user9Girl.jpg'),('radha@gmail.com','Kolkata','Radhika','1234','9874562514','Welcome User!','77145819_user10Girl.jpg'),('raghav@gmail.com','Kanpur','Raghav Sharma','1234','9966558800','Welcome User!','77207748_user3.jpg'),('rohan@gmail.com','Shimla','Rohan Verma','1234','9856323652','Welcome User!','26103607_user4.jpg'),('shambhavi@gmail.com','Mumbai','Shambhavi Pathak','1234','9685745252','Welcome User!','78123656_user16Girl.jpg'),('shraddha@gmail.com','Lucknow','Shraddha Gupta','1234','9129353390','Welcome User!','78194935_user17Girl.jpg');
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

-- Dump completed on 2026-04-13 14:59:27
