# 直接使用本地已有的 nginx:alpine 镜像（用镜像 ID 指定，彻底不查仓库）
FROM 35f3cbee4fb7 AS production-stage

# 把本地 dist 目录复制到 Nginx 静态资源目录
COPY dist /usr/share/nginx/html

# 暴露 80 端口
EXPOSE 80

# 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]
