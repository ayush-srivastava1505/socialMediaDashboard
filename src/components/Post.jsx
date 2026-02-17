import React from "react";

import ShareIcon from "@mui/icons-material/Share";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Checkbox from "@mui/material/Checkbox";
import FavoriteBorder from "@mui/icons-material/FavoriteBorder";
import Favorite from "@mui/icons-material/Favorite";
import Dish from "../assets/dish.jpg";
import Nature from "../assets/nature2.jpg";
import TechConf from "../assets/techconference.jpg";

import {
  Avatar,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  IconButton,
  Typography,
} from "@mui/material";

const Post = () => {
  const posts = [
    {
      id: 1,
      name: "Ayush",
      title: "Beautiful Nature",
      date: "February 10, 2026",
      image: Nature,
      description: "Nature always gives peace and positive energy.",
    },
    {
      id: 2,
      name: "Aru",
      title: "Tech Conference",
      date: "March 5, 2026",
      image: TechConf,
      description: "Attended an amazing tech conference today!",
    },
    {
      id: 3,
      name: "Abhi",
      title: "Shrimp and Chorizo Paella",
      date: "September 14, 2016",
      image: Dish,
      description:
        "This paneer is a perfect party dish and a fun meal to cook together.",
    },
  ];

  return (
    <>
      {posts.map((post) => (
        <Card sx={{ margin: 5 }} key={post.id}>
          <CardHeader
            avatar={<Avatar sx={{ bgcolor: "red" }}>{post.name[0]}</Avatar>}
            action={
              <IconButton>
                <MoreVertIcon />
              </IconButton>
            }
            title={post.name}
            subheader={post.date}
          />

          <CardMedia
            component="img"
            height="500"
            image={post.image}
            alt={post.title}
          />

          <CardContent>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {post.description}
            </Typography>
          </CardContent>

          <CardActions >
            <IconButton>
              <Checkbox
                icon={<FavoriteBorder />}
                checkedIcon={<Favorite sx={{ color: "red" }} />}
              />
            </IconButton>

            <IconButton>
              <ShareIcon />
            </IconButton>
          </CardActions>
        </Card>
      ))}
    </>
  );
};

export default Post;
