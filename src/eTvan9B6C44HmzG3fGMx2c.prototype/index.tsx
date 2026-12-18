import React, { useEffect, useState } from 'react'

import Home from '../fXjXELBq2cJmnL53nhGYct.frame'
import WhyAMC from '../i9JNhKAQ7R3VcyUMSRMVGB.frame'
import Mission from '../cF5GiUjXGoJzGXHq6hAbC2.frame'
import Administration from '../mt4NWEit69uUCpYAC3juTX.frame'
import Accreditations from '../nUmNj1qGurAP74Ts96TZSe.frame'
import Campus from '../aotjaSq1j586GLcvujLHQ1.frame'
import Curriculum from '../rhFbSQ3hxq5N2c7DbRpjDS.frame'
import Faculty from '../sKccirkbLzdyQjBrGveFzp.frame'
import Requirements from '../mUZfPZrumkqQjcEyxoMWMy.frame'
import Process from '../sjRNGdxdNhcK58n3WTu89P.frame'
import Fees from '../gMkVMUGdT5EZwx47pe8a8z.frame'
import Refund from '../wH6yaYf6UcvMdcSDJ95ETT.frame'
import Application from '../bEqc3r9UJdjnf2WfFeD2KV.frame'
import Mauritius from '../jNmFLDCt6aj7zNxm6nex6P.frame'
import Housing from '../pyn2q2bTzpnWGM9EsDtyvm.frame'
import Activities from '../bY7Q8GQTd1yB6R8s1hXJQW.frame'
import Contact from '../tkG9VVndmA1juaspe9wJRZ.frame'
import StyleGuide from '../e55hAh6eEd6be93zohZFCi.frame'

import type { Route } from '../shared/amc/site'

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export const folders = [
  { id: 'about', name: 'About', frames: ['i9JNhKAQ7R3VcyUMSRMVGB', 'cF5GiUjXGoJzGXHq6hAbC2', 'mt4NWEit69uUCpYAC3juTX', 'nUmNj1qGurAP74Ts96TZSe', 'aotjaSq1j586GLcvujLHQ1'] },
  { id: 'academics', name: 'Academics', frames: ['rhFbSQ3hxq5N2c7DbRpjDS', 'sKccirkbLzdyQjBrGveFzp'] },
  { id: 'admissions', name: 'Admissions', frames: ['mUZfPZrumkqQjcEyxoMWMy', 'sjRNGdxdNhcK58n3WTu89P', 'gMkVMUGdT5EZwx47pe8a8z', 'wH6yaYf6UcvMdcSDJ95ETT', 'bEqc3r9UJdjnf2WfFeD2KV'] },
  { id: 'students', name: 'Students', frames: ['jNmFLDCt6aj7zNxm6nex6P', 'pyn2q2bTzpnWGM9EsDtyvm', 'bY7Q8GQTd1yB6R8s1hXJQW', 'tkG9VVndmA1juaspe9wJRZ'] },
]

const ROUTES: Record<Route, string> = {
  home: 'fXjXELBq2cJmnL53nhGYct',
  advantages: 'i9JNhKAQ7R3VcyUMSRMVGB',
  mission: 'cF5GiUjXGoJzGXHq6hAbC2',
  admin: 'mt4NWEit69uUCpYAC3juTX',
  approval: 'nUmNj1qGurAP74Ts96TZSe',
  campus: 'aotjaSq1j586GLcvujLHQ1',
  curriculum: 'rhFbSQ3hxq5N2c7DbRpjDS',
  faculty: 'sKccirkbLzdyQjBrGveFzp',
  requirements: 'mUZfPZrumkqQjcEyxoMWMy',
  process: 'sjRNGdxdNhcK58n3WTu89P',
  fees: 'gMkVMUGdT5EZwx47pe8a8z',
  refund: 'wH6yaYf6UcvMdcSDJ95ETT',
  application: 'bEqc3r9UJdjnf2WfFeD2KV',
  mauritius: 'jNmFLDCt6aj7zNxm6nex6P',
  housing: 'pyn2q2bTzpnWGM9EsDtyvm',
  activity: 'bY7Q8GQTd1yB6R8s1hXJQW',
  contact: 'tkG9VVndmA1juaspe9wJRZ',
  styleguide: 'e55hAh6eEd6be93zohZFCi',
}

const SCREENS: Record<string, React.ComponentType<{ onNavigate?: (r: Route) => void }>> = {
  [ROUTES.home]: Home,
  [ROUTES.advantages]: WhyAMC,
  [ROUTES.mission]: Mission,
  [ROUTES.admin]: Administration,
  [ROUTES.approval]: Accreditations,
  [ROUTES.campus]: Campus,
  [ROUTES.curriculum]: Curriculum,
  [ROUTES.faculty]: Faculty,
  [ROUTES.requirements]: Requirements,
  [ROUTES.process]: Process,
  [ROUTES.fees]: Fees,
  [ROUTES.refund]: Refund,
  [ROUTES.application]: Application,
  [ROUTES.mauritius]: Mauritius,
  [ROUTES.housing]: Housing,
  [ROUTES.activity]: Activities,
  [ROUTES.contact]: Contact,
  [ROUTES.styleguide]: StyleGuide,
}

export default function AMCWebsite({ start }: { start?: string }) {
  const [screen, setScreen] = useState(() => (start && SCREENS[start] ? start : ROUTES.home))
  useEffect(() => { window.scrollTo({ top: 0 }) }, [screen])
  const Screen = SCREENS[screen] ?? Home
  return <Screen onNavigate={(r) => setScreen(ROUTES[r])} />
}
