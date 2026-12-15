module

public import EpsNetsAnalysis.Transversals.Treetop.Mesh

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge


open EpsNets3D.Branch

namespace Jet

variable {G : Gauge} {j : Jet} {a : Mark} {p : Pt}

theorem rest {x y : ℝ} (e : |x-y| ≤ G.δ^3) :
    G.Ap ((x-y)/G.δ^2) 0 0 := by
  apply G.small
  rw [abs_div,abs_of_pos (pow_pos G.dp _),div_le_iff₀ (pow_pos G.dp _)]
  rw [show G.δ*G.δ^2 = G.δ^3 by ring]
  exact e

theorem rest_bound {x y : ℝ} (u : G.Up y 5) (e : |x-y| ≤ G.δ^3) : G.Up x 6 := by
  have h := (rest e).cur.mul (exact_step G).cur.sq
  rw [div_mul_cancel₀ _ (pow_pos G.dp 2).ne'] at h
  have g := h.add u
  rwa [sub_add_cancel] at g

theorem fit_read (D : 1000 ≤ G.depth) (h : j.Small G) (t : a.Small G)
    (m : closeTo G j a p) : Fit G j a (read G p) := by
  let o := read G p
  let s := j.slot G a
  let ex := (o.x-s.1)/G.δ^2
  let ey := (o.y-s.2.1)/G.δ^2
  let ez := (o.z-s.2.2)/G.δ^2
  have hx : G.Up s.1 5 := slot_bound h t 0
  have hy : G.Up s.2.1 5 := slot_bound h t 1
  have hz : G.Up s.2.2 5 := slot_bound h t 2
  obtain ⟨mx,my,mz⟩ := near_slot D m
  have ax := rest_bound hx mx
  have ay := rest_bound hy my
  have az := rest_bound hz mz
  let w : R := ⟨ex,a.y+ey,a.z+ez,a.b^2+ex*(o.x+s.1)+G.δ^2*(o.y^2+o.z^2)⟩

  refine ⟨h,t,w,⟨?_,?_,?_,?_⟩,?_⟩
  · exact (rest mx).more (by decide)
  · exact ((t.y.ap.add (rest my)).more (by decide : _ ≤ 40)).eq rfl (add_zero _)
  · exact ((t.z.ap.add (rest mz)).more (by decide : _ ≤ 40)).eq rfl (add_zero _)
  · have b := (t.b.sq.ap.add ((rest mx).mul (ax.add hx).ap)).add
      ((exact_step G).sq.mul (ay.sq.add az.sq).ap)
    exact (b.more (by decide : _ ≤ 40)).eq rfl (by simp [Mark.off])
  have e₁ : G.δ^2*ex = o.x-s.1 := mul_div_cancel₀ _ (pow_pos G.dp 2).ne'
  have e₂ : G.δ^2*ey = o.y-s.2.1 := mul_div_cancel₀ _ (pow_pos G.dp 2).ne'
  have e₃ : G.δ^2*ez = o.z-s.2.2 := mul_div_cancel₀ _ (pow_pos G.dp 2).ne'
  change o = expand G j a w
  apply R.ext <;> simp only [expand,base,tan,w,R.plus,R.scale]
  · rw [e₁]
    simp only [s,slot];ring
  · rw [mul_add,e₂]
    simp only [s,slot];ring
  · rw [mul_add,e₃]
    simp only [s,slot];ring
  have f : o.h = o.x^2+G.δ^4*(o.y^2+o.z^2) := norm_read G p
  rw [f,mul_add (G.δ^2),mul_add (G.δ^2),← mul_assoc (G.δ^2) ex,e₁]
  simp only [s,slot]
  ring

end Jet

end
end EpsNets3D.Transversals.Treetop
