/-
  A pair of visible edges, one in each copy, becomes a facet.
  The four equations use divided differences to stay independent
  at scale zero.
-/
module
public import EpsNetsAnalysis.BranchSplit

@[expose] public section
namespace EpsNets3D.Branch
noncomputable section
open Filter Topology Matrix
open scoped Classical

namespace Split

def Aligned (g : Split) (t : ℝ) : Prop :=
  g.y*t + g.z*(-t^2) = 1 ∧ g.v*t + g.w*(-t^2) = 2 ∧
    g.y*g.w-g.z*g.v ≠ 0

def dr (g : Split) (s : Bool) (h : ℝ) (a b : Site) : Vec :=
  ![0,b.x-a.x,(b.x-a.x)*g.U s+h*(b.y-a.y),(b.x-a.x)*g.V s+h*(b.z-a.z)]
def dh (g : Split) (s : Bool) (h : ℝ) (a b : Site) :=
  2*g.X s*(b.x-a.x)+h*(b.x^2-a.x^2)

lemma dr_mul (g : Split) (s : Bool) (h : ℝ) (a b : Site) (v : Vec) :
    h*(g.dr s h a b ⬝ᵥ v) = ev v (g.put h s b) - ev v (g.put h s a) := by
  simp [ev,put,dr,dotProduct,Fin.sum_univ_four]
  ring

lemma dh_mul (g : Split) (s : Bool) (h : ℝ) (a b : Site) :
    h*g.dh s h a b = (g.put h s b).x^2 - (g.put h s a).x^2 := by
  simp [dh,put]
  ring

def sys (g : Split) (h : ℝ) (a b c d : Site) : Mat :=
  Matrix.of ![row (g.put h false a),g.dr false h a b,
              row (g.put h true c),g.dr true h c d]

def rhs (g : Split) (h : ℝ) (a b c d : Site) : Vec :=
  ![(g.put h false a).x^2,g.dh false h a b,(g.put h true c).x^2,g.dh true h c d]

lemma sys_zero {g : Split} {t : ℝ} (hg : g.Aligned t) {a b c d : Site}
    (h₁ : a.x ≠ b.x) (h₂ : c.x ≠ d.x) :
    (g.sys 0 a b c d).det ≠ 0 := by
  rw [det_iff]
  intro v hv
  have hv₀ := congrFun hv 0
  have hv₁ := congrFun hv 1
  have hv₂ := congrFun hv 2
  have hv₃ := congrFun hv 3
  simp [sys,put,row,dr,X,Y,Z,U,V,dotProduct,Fin.sum_univ_four]
    at hv₀ hv₁ hv₂ hv₃
  have hz₁ : v 1 = 0 :=
    hv₁.resolve_left (sub_ne_zero.mpr (Ne.symm h₁))
  have hA : g.y*v 2 + g.z*v 3 = 0 := by linarith
  have hB : g.v*v 2 + g.w*v 3 = 0 := by
    apply (mul_eq_zero.mp (show (d.x-c.x)*(g.v*v 2+g.w*v 3) = 0 from ?_)).resolve_left
      (sub_ne_zero.mpr (Ne.symm h₂))
    rw [hz₁] at hv₃
    linear_combination hv₃
  have hz₂ : v 2 = 0 := by
    apply (mul_eq_zero.mp (show (g.y*g.w-g.z*g.v)*v 2 = 0 from ?_)).resolve_left hg.2.2
    linear_combination g.w*hA - g.z*hB
  have hz₃ : v 3 = 0 := by
    apply (mul_eq_zero.mp (show (g.y*g.w-g.z*g.v)*v 3 = 0 from ?_)).resolve_left hg.2.2
    linear_combination g.y*hB - g.v*hA
  funext j
  fin_cases j <;> assumption

lemma sys_par {g : Split} {t : ℝ} (hg : g.Aligned t) (a b c d : Site) :
    g.sys 0 a b c d *ᵥ par t = g.rhs 0 a b c d := by
  funext j
  fin_cases j <;>
    simp [sys,put,row,dr,dh,X,Y,Z,U,V,rhs,par,dotProduct,Fin.sum_univ_four,mulVec]
  · linarith [hg.1]
  · linear_combination (d.x-c.x)*hg.2.1

lemma sys_cont (g : Split) (a b c d : Site) :
    Continuous (fun h => g.sys h a b c d) := by
  apply continuous_matrix
  intro i j
  fin_cases i <;> fin_cases j <;> simp [sys,dr,put,row] <;> fun_prop

lemma rhs_cont (g : Split) (a b c d : Site) :
    Continuous (fun h => g.rhs h a b c d) := by
  apply continuous_pi
  intro i
  fin_cases i <;> simp [rhs,dh,put] <;> fun_prop

lemma side_put (g : Split) (s : Bool) (h : ℝ) (p q r : Site) (c : Vec) :
    side (g.put h s p) (g.put h s q) (g.put h s r) c =
      h^4 * side p q r c := by
  rw [side_eq _ _ _ (c := c) (v := g.shift s h c) rfl rfl]
  unfold side
  rw [gap_shift,gap_shift,gap_shift]
  simp only [put]
  ring

variable {ι : Type}

def four (a b c d : ι) : Quad (Bool × ι) :=
  ![(false,a),(false,b),(true,c),(true,d)]

lemma four_reg {P : ι → Site} {a b c d : ι} {g : Split} {h : ℝ} (hh : 0 < h)
    (hd : (g.sys h (P a) (P b) (P c) (P d)).det ≠ 0) :
    Regular (g.both P h) (four a b c d) := by
  intro v hv
  have hl : ev v (g.put h false (P a)) = 0 := hv 0
  have hl' : ev v (g.put h false (P b)) = 0 := hv 1
  have hr : ev v (g.put h true (P c)) = 0 := hv 2
  have hr' : ev v (g.put h true (P d)) = 0 := hv 3
  apply (det_iff _).mp hd
  funext j
  fin_cases j
  · exact (row_ev _ _).trans hl
  · exact (mul_eq_zero.mp ((g.dr_mul false h (P a) (P b) v).trans
      (by rw [hl',hl,sub_self]))).resolve_left hh.ne'
  · exact (row_ev _ _).trans hr
  · exact (mul_eq_zero.mp ((g.dr_mul true h (P c) (P d) v).trans
      (by rw [hr',hr,sub_self]))).resolve_left hh.ne'

lemma gap_pair {g : Split} {s : Bool} {h : ℝ} {a b : Site} {v : Vec}
    (hv : row (g.put h s a) ⬝ᵥ v = (g.put h s a).x^2)
    (hw : g.dr s h a b ⬝ᵥ v = g.dh s h a b) :
    gap v (g.put h s a) = 0 ∧ gap v (g.put h s b) = 0 := by
  rw [row_ev] at hv
  have he := congrArg (fun z => h*z) hw
  rw [dr_mul,dh_mul] at he
  unfold gap
  constructor <;> linarith

lemma four_zero {P : ι → Site} {a b c d : ι} {g : Split} {h : ℝ} {v : Vec}
    (hv : g.sys h (P a) (P b) (P c) (P d) *ᵥ v = g.rhs h (P a) (P b) (P c) (P d)) :
    ∀ j, gap v (g.both P h (four a b c d j)) = 0 := by
  have hl := gap_pair (g := g) (h := h) (s := false) (a := P a) (b := P b) (v := v)
    (congrFun hv 0) (congrFun hv 1)
  have hr := gap_pair (g := g) (h := h) (s := true) (a := P c) (b := P d) (v := v)
    (congrFun hv 2) (congrFun hv 3)
  intro j
  fin_cases j
  · exact hl.1
  · exact hl.2
  · exact hr.1
  · exact hr.2

lemma gap_other {g : Split} {s : Bool} {a b r : Site} {h : ℝ} (hh : 0 < h) {v : Vec}
    (ha : gap v (g.put h s a) = 0) (hb : gap v (g.put h s b) = 0)
    (hs : 0 < side a b r v) : 0 < gap v (g.put h s r) := by
  have hp : 0 < side (g.put h s a) (g.put h s b) (g.put h s r) v := by
    rw [side_put]
    exact mul_pos (pow_pos hh _) hs
  unfold side at hp
  rw [ha,hb,sub_zero,sub_self,mul_zero,sub_zero,← mul_assoc,← sq] at hp
  exact pos_of_mul_pos_right hp (sq_nonneg _)

variable [Fintype ι] {P : ι → Site} {g : Split} {t : ℝ} {T : Finset ℝ}

lemma side_near {a b : ι} {c : ℝ → Vec} (hc : ContinuousAt c 0)
    (hz : c 0 = par t) (he : Edge P a b t) :
    ∀ᶠ h in 𝓝 (0 : ℝ), ∀ i, i ≠ a → i ≠ b → 0 < side (P a) (P b) (P i) (c h) := by
  apply (all_near _).mpr
  intro i
  by_cases ha : i = a
  · exact Eventually.of_forall fun _ hn => False.elim (hn ha)
  by_cases hb : i = b
  · exact Eventually.of_forall fun _ _ hn => False.elim (hn hb)
  have hs : 0 < side (P a) (P b) (P i) (c 0) := by rw [hz]; exact edge_side he ha hb
  exact (continuousAt_const.eventually_lt (side_cont hc _ _ _) hs).mono fun _ h _ _ => h

lemma cross_facet {a b c d : ι} (hg : g.Aligned t) (ht : t ∉ T)
    (hl : Edge P a b t) (hr : Edge P c d t) :
    ∀ᶠ h in 𝓝[>] (0 : ℝ), Facet (g.both P h) T (four a b c d) := by
  let M (h : ℝ) := g.sys h (P a) (P b) (P c) (P d)
  let R (h : ℝ) := g.rhs h (P a) (P b) (P c) (P d)
  let W (h : ℝ) := sol (M h) (R h)
  have hd : (M 0).det ≠ 0 := sys_zero hg hl.1 hr.1
  have hm : Continuous M := sys_cont _ _ _ _ _
  have hc : ContinuousAt W 0 := sol_cont hm (rhs_cont _ _ _ _ _) hd
  have hz : W 0 = par t := sol_unique hd (sys_par hg _ _ _ _)
  have hv := safe_near (T := T) (c := W) (by rw [hz]; exact par_safe ht) hc
  have hi := side_near hc hz hl
  have hj := side_near hc hz hr
  have hp : ∀ᶠ h in 𝓝[>] (0 : ℝ), 0 < h := self_mem_nhdsWithin
  have hall := ((hm.matrix_det.continuousAt.eventually_ne hd).and
    (hv.and (hi.and hj))).filter_mono (nhdsWithin_le_nhds (s := Set.Ioi 0))
  filter_upwards [hp,hall] with h hh hgo
  obtain ⟨hd',hs,hl',hr'⟩ := hgo
  have he : ∀ j, gap (W h) (g.both P h (four a b c d j)) = 0 :=
    four_zero (sol_ok hd' (R h))
  refine ⟨four_reg hh hd',W h,hs,he,?_⟩
  rintro ⟨s,i⟩ hi'
  cases s
  · exact gap_other (g := g) (s := false) hh (he 0) (he 1)
      (hl' i (by rintro rfl; exact hi' ⟨0,rfl⟩) (by rintro rfl; exact hi' ⟨1,rfl⟩))
  · exact gap_other (g := g) (s := true) hh (he 2) (he 3)
      (hr' i (by rintro rfl; exact hi' ⟨2,rfl⟩) (by rintro rfl; exact hi' ⟨3,rfl⟩))

end Split

end
end EpsNets3D.Branch
