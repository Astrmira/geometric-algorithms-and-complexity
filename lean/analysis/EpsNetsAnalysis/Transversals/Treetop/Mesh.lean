module

public import EpsNetsAnalysis.Transversals.Treetop.Jet
public import EpsNetsAnalysis.Transversals.Mesh.Round

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge


open EpsNets3D.Branch

namespace Jet

def slot (G : Gauge) (j : Jet) (a : Mark) : Pt :=
  (j.x+G.δ*a.b, j.y+G.δ*a.b*j.v+G.δ^2*a.y, j.z+G.δ*a.b*j.w+G.δ^2*a.z)

def mesh (G : Gauge) := G.hi (8*G.depth)
def target (G : Gauge) (j : Jet) (a : Mark) : Pt :=
  (mesh G * (j.slot G a).1,
   (mesh G * G.δ^2) * (j.slot G a).2.1,
   (mesh G * G.δ^2) * (j.slot G a).2.2)

def read (G : Gauge) (p : Pt) : R :=
  ⟨p.1/mesh G,p.2.1/(mesh G*G.δ^2),p.2.2/(mesh G*G.δ^2),norm3 p/(mesh G)^2⟩

def closeTo (G : Gauge) (j : Jet) (a : Mark) (p : Pt) :=
  ∀ i, |Mesh.co p i - Mesh.co (j.target G a) i| ≤ G.hi 10

variable {G : Gauge} {j : Jet} {a : Mark} {p : Pt}

theorem mesh_pos (G : Gauge) : 0 < mesh G := G.hp _

theorem slot_bound (h : j.Small G) (t : a.Small G) (l : Fin 3) :
    G.Up (Mesh.co (j.slot G a) l) 5 := by
  have d := (exact_step G).cur
  have u := d.mul t.b
  fin_cases l
  · exact (h.x.add u).more (by decide)
  · exact ((h.y.add (u.mul h.v)).add (d.sq.mul t.y)).more (by decide)
  · exact ((h.z.add (u.mul h.w)).add (d.sq.mul t.z)).more (by decide)

theorem point_bound (D : 1000 ≤ G.depth) (h : j.Small G) (t : a.Small G)
    (m : closeTo G j a p) (l : Fin 3) :
    |Mesh.co p l| ≤ G.hi (8*G.depth+6) := by
  have b : G.Up (mesh G) (8*G.depth) := (abs_of_pos (mesh_pos G)).le
  have c := b.mul (exact_step G).cur.sq
  have e : G.Up (Mesh.co (j.target G a) l) (8*G.depth+5) := by
    fin_cases l
    · exact b.mul (slot_bound h t 0)
    · exact c.mul (slot_bound h t 1)
    · exact c.mul (slot_bound h t 2)
  have f : G.Up (Mesh.co p l - Mesh.co (j.target G a) l) 10 := m l
  have g := (f.add e).more (show _ ≤ 8*G.depth+6 by omega)
  rwa [sub_add_cancel,Up] at g

theorem shrink (D : 1000 ≤ G.depth) {x y L : ℝ} (p : 0 < L)
    (e : G.hi (6*G.depth) ≤ L) (h : |x-L*y| ≤ G.hi 10) :
    |x/L-y| ≤ G.δ^3 := by
  rw [div_sub' p.ne',abs_div,abs_of_pos p,div_le_iff₀ p]
  have s : G.δ^3 * G.hi (6*G.depth) = G.hi (3*G.depth) := by
    have e₁ : G.δ^3 = G.lo (3*G.depth) := by
      rw [show 3*G.depth = G.depth+G.depth+G.depth by omega,la,la,δ];ring
    rw [e₁,show 6*G.depth = 3*G.depth+3*G.depth by omega,ha,← mul_assoc,lo,
      inv_mul_cancel₀ (G.hp _).ne',one_mul]
  exact (h.trans (G.hm (by omega : 10 ≤ 3*G.depth))).trans (s ▸
    mul_le_mul_of_nonneg_left e (pow_pos G.dp 3).le)

theorem near_slot (D : 1000 ≤ G.depth) (m : closeTo G j a p) :
    |(read G p).x-(j.slot G a).1| ≤ G.δ^3 ∧
    |(read G p).y-(j.slot G a).2.1| ≤ G.δ^3 ∧
    |(read G p).z-(j.slot G a).2.2| ≤ G.δ^3 := by
  have w : 0 < mesh G*G.δ^2 := mul_pos (mesh_pos G) (pow_pos G.dp 2)
  have z : G.hi (6*G.depth) ≤ mesh G*G.δ^2 := by
    rw [mesh,show 8*G.depth = 6*G.depth+(G.depth+G.depth) by omega,
      ha,ha,δ,lo,pow_two]
    field_simp [(G.hp G.depth).ne']
    exact le_rfl
  exact ⟨shrink D (mesh_pos G) (G.hm (by omega)) (m 0),shrink D w z (m 1),
    shrink D w z (m 2)⟩

theorem norm_read (G : Gauge) (p : Pt) :
    (read G p).h = (read G p).x^2 + G.δ^4*((read G p).y^2+(read G p).z^2) := by
  have u := (mesh_pos G).ne'
  have v := G.dp.ne'
  simp only [read,norm3]
  field_simp
  ring

end Jet

end
end EpsNets3D.Transversals.Treetop
