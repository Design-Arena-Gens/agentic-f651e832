'use client'

import { useState } from 'react'

export default function Home() {
  const [clientName, setClientName] = useState('')
  const [business, setBusiness] = useState('')
  const [clientNeed, setClientNeed] = useState('')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const generateEmail = async () => {
    if (!clientName || !business) {
      alert('Please fill in Client Name and Business/Niche')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientName, business, clientNeed })
      })
      const data = await response.json()
      setEmail(data.email)
    } catch (error) {
      alert('Error generating email')
    }
    setLoading(false)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email)
    alert('Email copied to clipboard!')
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        background: 'white',
        borderRadius: '16px',
        padding: '40px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          marginBottom: '8px',
          color: '#1a202c'
        }}>
          Cold Email Generator
        </h1>
        <p style={{
          color: '#718096',
          marginBottom: '32px'
        }}>
          Create personalized outreach emails for Hasnain Hafiz's content writing services
        </p>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontWeight: '600',
            color: '#2d3748'
          }}>
            Client Name *
          </label>
          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="e.g., Sarah Johnson"
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid #e2e8f0',
              borderRadius: '8px',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontWeight: '600',
            color: '#2d3748'
          }}>
            Business / Niche *
          </label>
          <input
            type="text"
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            placeholder="e.g., Tech Startup, E-commerce Store, Marketing Agency"
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid #e2e8f0',
              borderRadius: '8px',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontWeight: '600',
            color: '#2d3748'
          }}>
            Client Need (Optional)
          </label>
          <input
            type="text"
            value={clientNeed}
            onChange={(e) => setClientNeed(e.target.value)}
            placeholder="e.g., blog posts, SEO content, product descriptions"
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid #e2e8f0',
              borderRadius: '8px',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <button
          onClick={generateEmail}
          disabled={loading}
          style={{
            width: '100%',
            padding: '14px',
            background: loading ? '#cbd5e0' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: loading ? 'not-allowed' : 'pointer',
            marginBottom: '24px'
          }}
        >
          {loading ? 'Generating...' : 'Generate Email'}
        </button>

        {email && (
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '12px'
            }}>
              <h2 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#2d3748',
                margin: 0
              }}>
                Generated Email
              </h2>
              <button
                onClick={copyToClipboard}
                style={{
                  padding: '8px 16px',
                  background: '#48bb78',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Copy
              </button>
            </div>
            <div style={{
              background: '#f7fafc',
              padding: '20px',
              borderRadius: '8px',
              border: '2px solid #e2e8f0',
              whiteSpace: 'pre-wrap',
              lineHeight: '1.6',
              color: '#2d3748'
            }}>
              {email}
            </div>
          </div>
        )}

        <div style={{
          marginTop: '32px',
          padding: '16px',
          background: '#edf2f7',
          borderRadius: '8px'
        }}>
          <p style={{
            fontSize: '14px',
            color: '#4a5568',
            margin: 0
          }}>
            <strong>Sender:</strong> Hasnain Hafiz<br />
            <strong>Email:</strong> hasnainhafiz374@gmail.com<br />
            <strong>Service:</strong> Content Writing (blogs, articles, website content, SEO-friendly writing)
          </p>
        </div>
      </div>
    </div>
  )
}
