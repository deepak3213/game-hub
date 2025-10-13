import axios from "axios";

export default axios.create({
  baseURL: "https://api.rawg.io/api",
  params: {
    key: "31975b2fbd294d98915f3bfbdd180551",
  },
});
