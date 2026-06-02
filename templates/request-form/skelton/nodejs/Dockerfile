# Use an official Node.js runtime as a base image
FROM 979668027692.dkr.ecr.ap-south-1.amazonaws.com/node:21-alpine3.18

# --- S3-related environment variables ---
ENV S3_BUCKET=${S3_BUCKET}
ENV AWS_ACCESS_KEY_ID=${AWS_ACCESS_KEY_ID}
ENV AWS_SECRET_ACCESS_KEY=${AWS_SECRET_ACCESS_KEY}
ENV S3_REGION=${S3_REGION}
ENV MOUNT_POINT=${MOUNT_POINT}
ENV S3_ACL=private
ENV IAM_ROLE=none
ARG S3FS_VERSION=v1.93

# --- Install required tools and s3fs-fuse ---
RUN apk --update add fuse alpine-sdk automake autoconf libxml2-dev fuse-dev curl-dev git bash && \
    git clone https://github.com/s3fs-fuse/s3fs-fuse.git && \
    cd s3fs-fuse && \
    git checkout tags/${S3FS_VERSION} && \
    ./autogen.sh && \
    ./configure --prefix=/usr && \
    make && \
    make install && \
    cd .. && rm -rf s3fs-fuse && \
    rm -rf /var/cache/apk/*

# --- Entry script for S3 mount ---
COPY docker-entrypoint.sh /
RUN chmod +x /docker-entrypoint.sh
ENTRYPOINT ["/docker-entrypoint.sh"]

# --- Node.js app setup ---
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install Node.js dependencies
RUN npm install -f
RUN npm install -g pm2

# Install Java
RUN apk update && apk add openjdk11

# Copy application files
COPY . .

# Expose app port
EXPOSE 8088

# Start app with PM2
CMD ["pm2","start","src/server.js","--attach"]
