/*
 * TEST ONLY: deliberately vulnerable code to check that the Ostorlab Security Scanner
 * GitHub App posts pull request comments. Not wired into server.ts. Do not merge.
 */

import * as models from '../models/index'
import { type Request, type Response } from 'express'
import { exec } from 'child_process'

// SQL injection: user input concatenated into a raw query
export function lookupOrderTest () {
  return (req: Request, res: Response) => {
    const orderId = req.query.id as string
    models.sequelize.query('SELECT * FROM Orders WHERE id = ' + orderId)
      .then(([rows]: any) => res.json(rows))
      .catch((err: Error) => res.status(500).send(err.message))
  }
}

// OS command injection: user input passed to a shell
export function pingHostTest () {
  return (req: Request, res: Response) => {
    const host = req.query.host as string
    exec('ping -c 1 ' + host, (error, stdout) => {
      res.send(error ? error.message : stdout)
    })
  }
}

// Code injection: user input evaluated
export function calcTest () {
  return (req: Request, res: Response) => {
    // eslint-disable-next-line no-eval
    res.send(String(eval(req.body.expression)))
  }
}
