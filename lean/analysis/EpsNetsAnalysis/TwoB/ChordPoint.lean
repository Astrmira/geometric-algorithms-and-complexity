module

public import EpsNetsAnalysis.TwoB.ChordSide

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset


def blend (p q : Pt) (a : ℝ) : Pt :=
  ((1-a)*p.1+a*q.1,(1-a)*p.2+a*q.2)

def Segment (p q z : Pt) : Prop :=
  p ≠ q ∧ ∃ a : ℝ, 0 < a ∧ a < 1 ∧ z = blend p q a

def along (z u : Pt) (r : ℝ) : Pt := (z.1+r*u.1,z.2+r*u.2)
def diff (p q : Pt) : Pt := (p.1-q.1,p.2-q.2)
def valQ (A B : ℝ) (c z : Pt) := quad A B (diff z c)
def grad (A B : ℝ) (c z : Pt) : Pt := (2*A*(z.1-c.1),2*B*(z.2-c.2))
def twice (z : Pt) : Pt := (2*z.1,2*z.2)

variable {A B M : ℝ} {p q c x y z u : Pt}

theorem Segment.unit (h : Segment p q z) :
    ∃ (u : Pt) (r s : ℝ), pairSq u = 1 ∧ 0 < r ∧ 0 < s ∧
      p = along z u r ∧ q = along z u (-s) := by
  obtain ⟨d,a,l,r,rfl⟩ := h
  let t := Real.sqrt (pairSq (diff p q))
  have g : 0 < pairSq (diff p q) := by
    rcases ne_or_eq p.1 q.1 with e|e
    · exact add_pos_of_pos_of_nonneg (sq_pos_of_ne_zero (sub_ne_zero.mpr e)) (sq_nonneg _)
    · have k : p.2 ≠ q.2 := fun k => d (Prod.ext e k)
      exact add_pos_of_nonneg_of_pos (sq_nonneg _) (sq_pos_of_ne_zero (sub_ne_zero.mpr k))
  have tp : 0 < t := Real.sqrt_pos.mpr g
  refine ⟨((p.1-q.1)/t,(p.2-q.2)/t),a*t,(1-a)*t,?_,mul_pos l tp,
    mul_pos (sub_pos.mpr r) tp,?_,?_⟩
  · simp only [pairSq,div_pow,← add_div]
    exact (div_eq_one_iff_eq (pow_ne_zero _ tp.ne')).mpr (Real.sq_sqrt g.le).symm
  · apply Prod.ext <;> simp only [along,blend] <;> field_simp <;> ring
  · apply Prod.ext <;> simp only [along,blend] <;> field_simp <;> ring

theorem pair_along (z u : Pt) (r : ℝ) (h : pairSq u = 1) :
    pairSq (along z u r) = pairSq z + r*dot (twice z) u + r^2*1 := by
  unfold pairSq at h ⊢
  unfold along dot twice
  simp only
  linear_combination r^2*h

theorem val_along (A B : ℝ) (c z u : Pt) (r : ℝ) :
    valQ A B c (along z u r) =
      valQ A B c z + r*dot (grad A B c z) u + r^2*quad A B u := by
  simp only [valQ,diff,along,quad,dot,grad]
  ring

theorem Narrow.grad_lower (a : Narrow A B M) (c z : Pt) :
    M*(1-(1-valQ A B c z)) ≤ pairSq (grad A B c z) := by
  have x : 0 ≤ A := by linarith only [a.a,a.pos]
  have y : 0 ≤ B := by linarith only [a.b,a.pos]
  simp only [valQ,quad,diff,pairSq,grad]
  linarith only [mul_le_mul_of_nonneg_right a.a (mul_nonneg x (sq_nonneg (z.1-c.1))),
    mul_le_mul_of_nonneg_right a.b (mul_nonneg y (sq_nonneg (z.2-c.2)))]

theorem Narrow.chords (a : Narrow A B M) (h : Segment p q z) (h' : Segment x y z)
    (ip : pairSq p < 1) (iq : pairSq q < 1) (ox : 1 < pairSq x) (oy : 1 < pairSq y)
    (op : 1 < valQ A B c p) (oq : 1 < valQ A B c q)
    (ix : valQ A B c x < 1) (iy : valQ A B c y < 1) : False := by
  obtain ⟨u,r,s,eu,rp,sp,ep,eq⟩ := h.unit
  obtain ⟨v,t,w,ev,tp,wp,ex,ey⟩ := h'.unit
  rw [ep,pair_along _ _ _ eu] at ip
  rw [eq,pair_along _ _ _ eu] at iq
  rw [ex,pair_along _ _ _ ev] at ox
  rw [ey,pair_along _ _ _ ev] at oy
  rw [ep,val_along] at op
  rw [eq,val_along] at oq
  rw [ex,val_along] at ix
  rw [ey,val_along] at iy
  have e : BothIn (1-pairSq z) 1 (dot (twice z) u) r s :=
    ⟨by linarith only [ip],by linarith only [iq]⟩
  have z0 : 0 ≤ pairSq z := add_nonneg (sq_nonneg _) (sq_nonneg _)
  have z1 : pairSq z ≤ 1 := by
    linarith only [e.middle rp sp,mul_pos rp sp]
  obtain ⟨l,k⟩ := abs_coords z1
  have fx : |(twice z).1| ≤ 2 := by simp only [twice,abs_mul,abs_of_pos (by norm_num : (0:ℝ)<2)]; linarith
  have fy : |(twice z).2| ≤ 2 := by simp only [twice,abs_mul,abs_of_pos (by norm_num : (0:ℝ)<2)]; linarith
  exact a.exclude eu ev rp sp tp wp (by linarith only [z0]) fx fy (a.grad_lower c z) e
    ⟨by linarith only [ox],by linarith only [oy]⟩
    ⟨by linarith only [op],by linarith only [oq]⟩
    ⟨by linarith only [ix],by linarith only [iy]⟩

end
end EpsNets3D.TwoB.Upper
