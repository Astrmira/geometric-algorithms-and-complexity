module

public import EpsNetsAnalysis.Transversals.Proof19.WireObstruction

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Cut
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open EpsNets3D.Transversals.Lattice NetGraph

abbrev Four := Fin 4

def sample : Four → Pt := ![(0,0),(200,0),(100,99),(10,80)]

def actual (i : Four) : ℂ := point (sample i)/100

def gabriel (x : Four → ℂ) (i j : Four) := i ≠ j ∧
  ∀ k, dist (x i) (x j)^2 ≤ dist (x i) (x k)^2 + dist (x j) (x k)^2

def disc (i j : Four) := i ≠ j ∧ ∀ k,
  sq (sample i) (sample j) ≤ sq (sample i) (sample k) + sq (sample j) (sample k)

theorem hundred (i j : Four) :
    dist (actual i) (actual j)^2 = (sq (sample i) (sample j):ℝ)/10000 := by
  rw [sq_cast,dist_eq_norm,dist_eq_norm,actual,actual,←sub_div,norm_div]
  norm_num;ring

theorem test (i j : Four) : gabriel actual i j ↔ disc i j := by
  simp only [gabriel,disc,hundred]
  apply and_congr_right
  intro _
  apply forall_congr'
  intro k
  rw [←add_div,div_le_div_iff_of_pos_right (by norm_num)]
  exact_mod_cast Iff.rfl

theorem diameter (i j k : Four) :
    dist (actual i) (actual j)^2 ≤ dist (actual i) (actual k)^2 +
      dist (actual j) (actual k)^2 ↔
    dist (actual i) (actual j)^2 ≤ 4*dist (actual k) ((actual i+actual j)/2)^2 := by
  simp only [dist_eq_norm,←Complex.normSq_eq_norm_sq,Complex.normSq_apply,
    Complex.sub_re,Complex.sub_im,Complex.div_ofNat_re,Complex.div_ofNat_im,
    Complex.add_re,Complex.add_im]
  constructor <;> intro h <;> linarith

theorem failure :
    Function.Injective actual ∧ (∀ j, gabriel actual 0 j ↔ j=3) ∧
    dist (actual 3) (actual 1)^2 = 17/4 ∧ dist (actual 0) (actual 1)^2 = 4 ∧
    ¬∀ i j, j ≠ i → ∃ k, gabriel actual i k ∧ dist (actual k) (actual j) < dist (actual i) (actual j) := by
  have h : ∀ j, disc 0 j ↔ j=3 := by unfold disc;decide +kernel
  have v (j) := (test 0 j).trans (h j)
  have a : dist (actual 3) (actual 1)^2 = 17/4 := by rw [hundred];norm_num [sample,Lattice.sq]
  have b : dist (actual 0) (actual 1)^2 = 4 := by rw [hundred];norm_num [sample,Lattice.sq]
  refine ⟨?_,v,a,b,?_⟩
  · intro i j e
    apply (show ∀ i j, sample i = sample j → i=j by decide +kernel) i j
    apply point_inj
    exact (div_left_inj₀ (by norm_num : (100:ℂ)≠0)).mp e
  intro g
  obtain ⟨k,t,l⟩ := g 0 1 (by decide)
  rw [(v k).mp t] at l
  linarith [pow_le_pow_left₀ dist_nonneg l.le 2]

end
end EpsNets3D.Transversals.Hard.Cut
