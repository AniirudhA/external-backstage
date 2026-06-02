{{- define "xceler-service.name" -}}
xceler-service-t
{{- end }}

{{- define "xceler-service.fullname" -}}
{{ .Release.Name }}-{{ include "xceler-service.name" . }}
{{- end }}

{{- define "xceler-service.labels" -}}
app.kubernetes.io/name: {{ include "xceler-service.name" . }}
app.kubernetes.io/instance: {{ .Release.Name }}
{{- end }}name: xceler-service-t