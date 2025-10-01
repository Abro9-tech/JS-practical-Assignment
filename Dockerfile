# Use a lightweight web server
FROM nginx:alpine

# Copy only the public folder contents into nginx html folder
COPY public/ /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]

